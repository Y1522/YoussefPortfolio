import React, { useState, useRef, useEffect, useCallback } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SUPPORTED_LANGS,
  VOICE_LOCALES,
  UI_TEXT,
  getWelcomeMessage,
  analyzeQuery,
} from '../data/youssefBotKnowledge';
import {
  searchWikipedia,
  fetchGitHubLive,
  fetchWeather,
  describeWeatherCode,
  buildSearchLinks,
} from '../data/webSearch';

const dotBounce = keyframes`
  0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
  40% { transform: translateY(-5px); opacity: 1; }
`;

const Backdrop = styled(motion.div)`
  position: fixed;
  inset: 0;
  background: rgba(5, 8, 22, 0.45);
  backdrop-filter: blur(4px);
  z-index: 250;

  @media (min-width: 769px) {
    background: rgba(5, 8, 22, 0.18);
    backdrop-filter: none;
  }
`;

const ChatWindow = styled(motion.aside)`
  position: fixed;
  right: 1.5rem;
  bottom: 1.5rem;
  width: min(440px, calc(100vw - 2rem));
  height: min(650px, calc(100vh - 2.5rem));
  z-index: 260;
  display: flex;
  flex-direction: column;
  border-radius: 24px;
  overflow: hidden;
  background: rgba(9, 13, 32, 0.95);
  backdrop-filter: blur(22px);
  -webkit-backdrop-filter: blur(22px);
  border: 1px solid rgba(145, 94, 255, 0.38);
  box-shadow: 0 28px 80px rgba(0, 0, 0, 0.65), 0 0 40px rgba(145, 94, 255, 0.2);

  @media (max-width: 520px) {
    right: 0.6rem;
    left: 0.6rem;
    bottom: 0.6rem;
    width: auto;
    height: min(86vh, 650px);
    border-radius: 22px;
  }
`;

const ChatHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.9rem 1.1rem;
  background: linear-gradient(120deg, rgba(145, 94, 255, 0.24), rgba(0, 171, 250, 0.18));
  border-bottom: 1px solid rgba(148, 163, 255, 0.18);
`;

const BotIdentity = styled.div`
  display: flex;
  align-items: center;
  gap: 0.72rem;
`;

const BotAvatar = styled.div`
  position: relative;
  width: 40px;
  height: 40px;
  border-radius: 13px;
  background: linear-gradient(135deg, #915eff, #00abfa);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  box-shadow: 0 6px 18px rgba(145, 94, 255, 0.4);

  &::after {
    content: '';
    position: absolute;
    right: -2px;
    bottom: -2px;
    width: 11px;
    height: 11px;
    border-radius: 50%;
    background: #2dd4bf;
    border: 2px solid #090d20;
  }
`;

const BotMeta = styled.div`
  h4 {
    font-family: var(--font-display);
    font-size: 0.98rem;
    font-weight: 700;
    color: var(--text-primary);
    line-height: 1.2;
  }

  span {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: #7af0df;
  }
`;

const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.38rem;
`;

const IconBtn = styled.button`
  width: 32px;
  height: 32px;
  border-radius: 10px;
  border: 1px solid rgba(148, 163, 255, 0.2);
  background: ${(props) =>
    props.$active ? 'rgba(0, 171, 250, 0.24)' : 'rgba(255, 255, 255, 0.05)'};
  color: ${(props) => (props.$active ? '#8ee0ff' : 'var(--text-secondary)')};
  font-size: 0.9rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    color: #fff;
    border-color: var(--accent-cyan);
    background: rgba(0, 171, 250, 0.18);
  }
`;

const LangBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.45rem;
  padding: 0.5rem 0.95rem;
  background: rgba(5, 8, 22, 0.55);
  border-bottom: 1px solid rgba(148, 163, 255, 0.1);
`;

const LangPills = styled.div`
  display: inline-flex;
  gap: 0.3rem;
`;

const LangBtn = styled.button`
  padding: 0.24rem 0.62rem;
  border-radius: 999px;
  border: 1px solid
    ${(props) =>
      props.$active ? 'rgba(0, 171, 250, 0.6)' : 'rgba(148, 163, 255, 0.18)'};
  background: ${(props) =>
    props.$active
      ? 'linear-gradient(120deg, rgba(145, 94, 255, 0.42), rgba(0, 171, 250, 0.32))'
      : 'rgba(255, 255, 255, 0.03)'};
  color: ${(props) => (props.$active ? '#ffffff' : 'var(--text-secondary)')};
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s ease;

  &:hover {
    color: #fff;
    border-color: var(--accent-cyan);
  }
`;

const ActiveLangHint = styled.span`
  font-family: var(--font-mono);
  font-size: 0.68rem;
  color: var(--text-muted);
`;

const QuickRow = styled.div`
  display: flex;
  gap: 0.42rem;
  padding: 0.6rem 0.95rem 0.55rem;
  overflow-x: auto;
  border-bottom: 1px solid rgba(148, 163, 255, 0.1);
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const QuickChip = styled.button`
  flex-shrink: 0;
  padding: 0.34rem 0.74rem;
  border-radius: 999px;
  border: 1px solid rgba(145, 94, 255, 0.32);
  background: rgba(145, 94, 255, 0.1);
  color: #e4e9ff;
  font-family: var(--font-mono);
  font-size: 0.71rem;
  cursor: pointer;
  transition: all 0.18s ease;

  &:hover {
    border-color: var(--accent-cyan);
    background: rgba(0, 171, 250, 0.18);
  }
`;

const MessagesArea = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 0.95rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(145, 94, 255, 0.45);
    border-radius: 999px;
  }
`;

const MsgRow = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: ${(props) => (props.$user ? 'flex-end' : 'flex-start')};
  gap: 0.4rem;
`;

const Bubble = styled.div`
  max-width: 90%;
  padding: 0.76rem 0.96rem;
  border-radius: ${(props) =>
    props.$user ? '16px 16px 4px 16px' : '16px 16px 16px 4px'};
  background: ${(props) =>
    props.$user
      ? 'linear-gradient(120deg, #915eff, #5b8cff 55%, #00abfa)'
      : 'rgba(20, 27, 58, 0.9)'};
  border: ${(props) =>
    props.$user ? 'none' : '1px solid rgba(148, 163, 255, 0.2)'};
  color: #f4f6ff;
  font-size: 0.89rem;
  line-height: 1.58;
  white-space: pre-wrap;
  word-break: break-word;
  direction: ${(props) => props.$dir || 'ltr'};
  text-align: ${(props) => (props.$dir === 'rtl' ? 'right' : 'left')};

  strong {
    color: ${(props) => (props.$user ? '#ffffff' : '#7fd8ff')};
    font-weight: 600;
  }

  em {
    color: #c7d0f0;
    font-style: italic;
  }

  code {
    font-family: var(--font-mono);
    font-size: 0.82em;
    background: rgba(0, 171, 250, 0.14);
    border: 1px solid rgba(0, 171, 250, 0.26);
    border-radius: 6px;
    padding: 0.08rem 0.35rem;
    color: #9be4ff;
    direction: ltr;
    unicode-bidi: isolate;
  }
`;

const MetaFooter = styled.div`
  display: flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0 0.2rem;
`;

const SourceBadge = styled.span`
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--text-muted);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(148, 163, 255, 0.14);
  padding: 0.12rem 0.45rem;
  border-radius: 999px;
`;

const SpeakBtn = styled.button`
  background: none;
  border: 1px solid transparent;
  border-radius: 999px;
  color: ${(props) => (props.$speaking ? '#7af0df' : 'var(--text-muted)')};
  font-size: 0.72rem;
  padding: 0.1rem 0.42rem;
  cursor: pointer;
  transition: all 0.18s ease;

  &:hover {
    color: #fff;
    border-color: rgba(0, 171, 250, 0.38);
    background: rgba(0, 171, 250, 0.12);
  }
`;

const ActionChips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.38rem;
  max-width: 94%;
`;

const ActionBtn = styled.button`
  padding: 0.35rem 0.74rem;
  border-radius: 10px;
  border: 1px solid rgba(0, 171, 250, 0.4);
  background: rgba(0, 171, 250, 0.12);
  color: #8ee0ff;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.18s ease;

  &:hover {
    background: linear-gradient(120deg, rgba(145, 94, 255, 0.45), rgba(0, 171, 250, 0.35));
    color: #fff;
    border-color: rgba(145, 94, 255, 0.6);
  }
`;

const ActionLink = styled.a`
  padding: 0.35rem 0.74rem;
  border-radius: 10px;
  border: 1px solid rgba(145, 94, 255, 0.42);
  background: rgba(145, 94, 255, 0.14);
  color: #d6c8ff;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.18s ease;

  &:hover {
    background: linear-gradient(120deg, rgba(145, 94, 255, 0.5), rgba(0, 171, 250, 0.35));
    color: #fff;
  }
`;

const FollowUpRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  max-width: 94%;
`;

const FollowUpBtn = styled.button`
  padding: 0.25rem 0.64rem;
  border-radius: 999px;
  border: 1px dashed rgba(148, 163, 255, 0.32);
  background: transparent;
  color: var(--text-secondary);
  font-size: 0.73rem;
  cursor: pointer;
  transition: all 0.18s ease;

  &:hover {
    color: #fff;
    border-color: var(--accent-cyan);
    border-style: solid;
    background: rgba(0, 171, 250, 0.1);
  }
`;

const TypingBubble = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.65rem 0.92rem;
  border-radius: 16px 16px 16px 4px;
  background: rgba(20, 27, 58, 0.9);
  border: 1px solid rgba(148, 163, 255, 0.2);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--text-secondary);

  .dots {
    display: inline-flex;
    gap: 4px;
  }

  .dots span {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #00abfa;
    animation: ${dotBounce} 1s ease-in-out infinite;
  }

  .dots span:nth-child(2) { animation-delay: 0.16s; background: #915eff; }
  .dots span:nth-child(3) { animation-delay: 0.32s; }
`;

const InputBar = styled.form`
  display: flex;
  align-items: center;
  gap: 0.48rem;
  padding: 0.72rem 0.82rem;
  border-top: 1px solid rgba(148, 163, 255, 0.14);
  background: rgba(5, 8, 22, 0.82);
`;

const WebToggle = styled.button`
  flex-shrink: 0;
  height: 40px;
  padding: 0 0.62rem;
  border-radius: 11px;
  border: 1px solid
    ${(props) =>
      props.$active ? 'rgba(45, 212, 191, 0.65)' : 'rgba(148, 163, 255, 0.22)'};
  background: ${(props) =>
    props.$active ? 'rgba(45, 212, 191, 0.18)' : 'rgba(255, 255, 255, 0.04)'};
  color: ${(props) => (props.$active ? '#7af0df' : 'var(--text-secondary)')};
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.28rem;
  transition: all 0.18s ease;

  &:hover {
    border-color: rgba(45, 212, 191, 0.55);
    color: #fff;
  }
`;

const ChatInput = styled.input`
  flex: 1;
  min-width: 0;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(148, 163, 255, 0.2);
  border-radius: 12px;
  padding: 0.64rem 0.85rem;
  color: #f4f6ff;
  font-family: var(--font-body);
  font-size: 0.88rem;
  direction: ${(props) => props.$dir || 'ltr'};

  &:focus {
    outline: none;
    border-color: var(--accent-cyan);
    background: rgba(255, 255, 255, 0.08);
  }

  &::placeholder {
    color: var(--text-muted);
  }
`;

const SendBtn = styled(motion.button)`
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #915eff, #00abfa);
  color: #fff;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 16px rgba(145, 94, 255, 0.35);

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;

const hasArabic = (text) => /[\u0600-\u06FF]/.test(text || '');

const renderFormattedText = (text) =>
  text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={i}>{part.slice(1, -1)}</code>;
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });

const stripMarkdownForSpeech = (text) =>
  (text || '')
    .replace(/\*\*|\*|`/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu, '')
    .trim();

const formatGithubReply = (data, lang) => {
  const repoLines = data.repos
    .map(
      (r) =>
        `• **${r.name}**${r.language ? ` (${r.language})` : ''}${r.stars > 0 ? ` ⭐ ${r.stars}` : ''}`
    )
    .join('\n');

  if (lang === 'ar') {
    return {
      text: `دي آخر بيانات **GitHub المباشرة** لـ Y1522 🐙:\n\n• **الريبوز العامة:** ${data.publicRepos}\n• **المتابعين:** ${data.followers}\n\n**أحدث الريبوز المحدّثة:**\n${repoLines}`,
      actions: [
        { label: 'افتح GitHub ↗', type: 'link', url: data.htmlUrl },
        ...data.repos.slice(0, 2).map((r) => ({ label: `${r.name} ↗`, type: 'link', url: r.url })),
      ],
      source: 'github',
    };
  }
  if (lang === 'de') {
    return {
      text: `Aktuelle **Live-GitHub-Daten** für Y1522 🐙:\n\n• **Öffentliche Repos:** ${data.publicRepos}\n• **Follower:** ${data.followers}\n\n**Zuletzt aktualisierte Repos:**\n${repoLines}`,
      actions: [
        { label: 'GitHub öffnen ↗', type: 'link', url: data.htmlUrl },
        ...data.repos.slice(0, 2).map((r) => ({ label: `${r.name} ↗`, type: 'link', url: r.url })),
      ],
      source: 'github',
    };
  }
  return {
    text: `Live **GitHub stats** for **Y1522** 🐙:\n\n• **Public repos:** ${data.publicRepos}\n• **Followers:** ${data.followers}\n\n**Recently updated:**\n${repoLines}`,
    actions: [
      { label: 'Open GitHub ↗', type: 'link', url: data.htmlUrl },
      ...data.repos.slice(0, 2).map((r) => ({ label: `${r.name} ↗`, type: 'link', url: r.url })),
    ],
    source: 'github',
  };
};

const formatWeatherReply = (data, lang) => {
  const cond = describeWeatherCode(data.code, lang);
  const place = data.country ? `${data.city}, ${data.country}` : data.city;

  if (lang === 'ar') {
    return {
      text: `الطقس دلوقتي في **${place}**:\n\n• **الحالة:** ${cond}\n• **درجة الحرارة:** ${data.temp}°C\n• **الرطوبة:** ${data.humidity}%\n• **الرياح:** ${data.wind} km/h`,
      source: 'weather',
    };
  }
  if (lang === 'de') {
    return {
      text: `Aktuelles Wetter in **${place}**:\n\n• **Bedingung:** ${cond}\n• **Temperatur:** ${data.temp}°C\n• **Luftfeuchtigkeit:** ${data.humidity}%\n• **Wind:** ${data.wind} km/h`,
      source: 'weather',
    };
  }
  return {
    text: `Live weather in **${place}**:\n\n• **Condition:** ${cond}\n• **Temperature:** ${data.temp}°C\n• **Humidity:** ${data.humidity}%\n• **Wind:** ${data.wind} km/h`,
    source: 'weather',
  };
};

const formatWebReply = (result, query, lang) => {
  const links = buildSearchLinks(query);
  if (result) {
    const labelWiki =
      lang === 'ar'
        ? `ويكيبيديا (${result.wikiLang.toUpperCase()}) ↗`
        : lang === 'de'
        ? `Wikipedia (${result.wikiLang.toUpperCase()}) ↗`
        : `Wikipedia (${result.wikiLang.toUpperCase()}) ↗`;

    const prefix =
      lang === 'ar'
        ? `دورتلك ع النت ولقيت ده عن **${result.title}** 🌐:\n\n`
        : lang === 'de'
        ? `Live im Web gefunden zu **${result.title}** 🌐:\n\n`
        : `Here's what I found live for **${result.title}** 🌐:\n\n`;

    return {
      text: `${prefix}${result.extract}`,
      actions: [
        { label: labelWiki, type: 'link', url: result.url },
        { label: 'Google ↗', type: 'link', url: links.google },
      ],
      source: 'web',
    };
  }

  return {
    text:
      lang === 'ar'
        ? `ملقتش ملخص مباشر لـ **"${query}"** على ويكيبيديا دلوقتي، بس تقدر تدور عليها علطول من اللينكات دي 👇\nأو اسألني أي حاجة عن يوسف!`
        : lang === 'de'
        ? `Ich habe dazu keinen direkten Wikipedia-Treffer für **"${query}"** gefunden – hier sind direkte Suchlinks 👇\nOder frag mich etwas über Youssef!`
        : `I couldn't pull a direct Wikipedia summary for **"${query}"** right now — try these quick search links 👇\nOr ask me anything about Youssef!`,
    actions: [
      { label: 'Google ↗', type: 'link', url: links.google },
      { label: 'DuckDuckGo ↗', type: 'link', url: links.duckduckgo },
    ],
    source: 'web',
  };
};

const getSourceBadgeText = (msg, ui) => {
  if (msg.source === 'web') return ui.badgeWeb;
  if (msg.source === 'github') return ui.badgeGithub;
  if (msg.source === 'weather') return ui.badgeWeather;
  return ui.badgeLocal;
};

const RobotChatbot = ({ isOpen, persona = 'robo', onClose, onNavigate }) => {
  const [langMode, setLangMode] = useState('auto');
  const [activeLang, setActiveLang] = useState('en');
  const [messages, setMessages] = useState(() => [getWelcomeMessage('en', persona)]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingKind, setLoadingKind] = useState('local');
  const [forceWeb, setForceWeb] = useState(false);
  const [speakingId, setSpeakingId] = useState(null);
  const [autoSpeak, setAutoSpeak] = useState(false);

  const isBeary = persona === 'beary';
  const contextRef = useRef({});
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const requestIdRef = useRef(0);

  const ui = UI_TEXT[activeLang] || UI_TEXT.en;
  const headerTitle = isBeary
    ? activeLang === 'ar'
      ? 'بيري · مساعد يوسف الذكي'
      : activeLang === 'de'
      ? 'Beary · Youssefs KI-Guide'
      : "Beary · Youssef's AI Guide"
    : ui.botTitle;
  const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id.startsWith('welcome')) {
        return [getWelcomeMessage(activeLang, persona)];
      }
      return prev;
    });
  }, [persona, activeLang]);

  const stopSpeaking = useCallback(() => {
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  }, [speechSupported]);

  const speakMessage = useCallback(
    (msg) => {
      if (!speechSupported || !msg) return;
      if (speakingId === msg.id) {
        stopSpeaking();
        return;
      }
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(stripMarkdownForSpeech(msg.text));
      const targetLocale = VOICE_LOCALES[msg.lang || activeLang] || 'en-US';
      utter.lang = targetLocale;
      utter.rate = 1.03;

      const voices = window.speechSynthesis.getVoices();
      const exact = voices.find((v) => v.lang.toLowerCase() === targetLocale.toLowerCase());
      const prefix = voices.find((v) =>
        v.lang.toLowerCase().startsWith(targetLocale.slice(0, 2).toLowerCase())
      );
      if (exact || prefix) {
        utter.voice = exact || prefix;
      }

      utter.onend = () => setSpeakingId(null);
      utter.onerror = () => setSpeakingId(null);
      setSpeakingId(msg.id);
      window.speechSynthesis.speak(utter);
    },
    [speechSupported, speakingId, stopSpeaking, activeLang]
  );

  useEffect(() => {
    if (isOpen) {
      const focusTimer = setTimeout(() => inputRef.current?.focus(), 140);
      const handleKey = (e) => {
        if (e.key === 'Escape') {
          stopSpeaking();
          onClose();
        }
      };
      window.addEventListener('keydown', handleKey);
      return () => {
        clearTimeout(focusTimer);
        window.removeEventListener('keydown', handleKey);
      };
    }
    stopSpeaking();
    return undefined;
  }, [isOpen, onClose, stopSpeaking]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleLangChange = (mode) => {
    setLangMode(mode);
    const next = mode === 'auto' ? activeLang : mode;
    setActiveLang(next);
    if (messages.length === 1 && messages[0].id.startsWith('welcome')) {
      setMessages([getWelcomeMessage(next, persona)]);
    }
  };

  const appendBotMessage = (payload, lang, startedAt) => {
    const elapsedMs = Math.max(1, Math.round(performance.now() - startedAt));
    const botMsg = {
      id: `b-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: 'bot',
      lang,
      latencyMs: elapsedMs,
      ...payload,
    };
    setMessages((prev) => [...prev, botMsg]);
    if (autoSpeak) {
      speakMessage(botMsg);
    }
  };

  const sendMessage = async (rawText) => {
    const trimmed = (rawText || '').trim();
    if (!trimmed || isLoading) return;

    const reqId = ++requestIdRef.current;
    const startedAt = performance.now();
    const userMsg = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      lang: hasArabic(trimmed) ? 'ar' : activeLang,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    const plan = analyzeQuery(trimmed, {
      langMode,
      currentLang: activeLang,
      context: contextRef.current,
      forceWeb,
    });
    if (forceWeb) setForceWeb(false);

    contextRef.current = plan.context || contextRef.current;
    setActiveLang(plan.lang);

    // Ultra-fast instant local reply (no sluggish fake delay!)
    if (plan.type === 'local') {
      appendBotMessage(plan.reply, plan.lang, startedAt);
      return;
    }

    // Live internet lookup path
    setIsLoading(true);
    setLoadingKind(plan.type);
    try {
      let payload;
      if (plan.type === 'github_live') {
        const gh = await fetchGitHubLive();
        payload = formatGithubReply(gh, plan.lang);
      } else if (plan.type === 'weather') {
        const weather = await fetchWeather(plan.city);
        if (weather) {
          payload = formatWeatherReply(weather, plan.lang);
        } else {
          payload = {
            text:
              plan.lang === 'ar'
                ? `ملقتش مدينة باسم **"${plan.city}"** — جرب تكتب اسم المدينة بالإنجليزي أو اسألني عن الطقس في إسكندرية!`
                : plan.lang === 'de'
                ? `Ich konnte keine Stadt namens **"${plan.city}"** finden – versuch es mit dem englischen Namen!`
                : `I couldn't find a city named **"${plan.city}"** — try checking the spelling!`,
            source: 'weather',
          };
        }
      } else {
        const wiki = await searchWikipedia(plan.searchQuery, plan.lang);
        payload = formatWebReply(wiki, plan.searchQuery, plan.lang);
      }

      if (requestIdRef.current === reqId) {
        appendBotMessage(payload, plan.lang, startedAt);
      }
    } catch {
      if (requestIdRef.current === reqId) {
        const links = buildSearchLinks(plan.searchQuery || trimmed);
        appendBotMessage(
          {
            text:
              plan.lang === 'ar'
                ? 'معرفتش أوصل للنت دلوقتي (ممكن اتصال أو ضغط لحظي) — تقدر تجرب اللينك ده أو تسألني أي حاجة عن يوسف!'
                : plan.lang === 'de'
                ? 'Die Live-Verbindung hat gerade nicht geklappt – probier diese Suchlinks oder frag mich etwas über Youssef!'
                : 'Live lookup failed right now (offline or temporary limit) — try these links directly or ask me about Youssef!',
            actions: [
              { label: 'Google ↗', type: 'link', url: links.google },
              { label: 'DuckDuckGo ↗', type: 'link', url: links.duckduckgo },
            ],
            source: 'web',
          },
          plan.lang,
          startedAt
        );
      }
    } finally {
      if (requestIdRef.current === reqId) {
        setIsLoading(false);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    requestIdRef.current++;
    stopSpeaking();
    contextRef.current = {};
    setIsLoading(false);
    setForceWeb(false);
    setInput('');
    setMessages([getWelcomeMessage(activeLang, persona)]);
  };

  const handleAction = (target) => {
    if (onNavigate) onNavigate(target);
    if (window.innerWidth < 768) {
      stopSpeaking();
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <Backdrop
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              stopSpeaking();
              onClose();
            }}
          />
          <ChatWindow
            role="dialog"
            aria-label="Chat with Robo about Youssef"
            initial={{ opacity: 0, y: 28, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          >
            <ChatHeader>
              <BotIdentity>
                <BotAvatar>{isBeary ? '🐻' : '🤖'}</BotAvatar>
                <BotMeta>
                  <h4>{headerTitle}</h4>
                  <span>● {ui.status}</span>
                </BotMeta>
              </BotIdentity>
              <HeaderActions>
                {speechSupported && (
                  <IconBtn
                    type="button"
                    $active={autoSpeak}
                    onClick={() => {
                      if (autoSpeak) stopSpeaking();
                      setAutoSpeak((v) => !v);
                    }}
                    title={autoSpeak ? ui.stopSpeakTitle : ui.speakTitle}
                    aria-label={autoSpeak ? 'Disable auto voice' : 'Enable auto voice'}
                  >
                    {autoSpeak ? '🔊' : '🔇'}
                  </IconBtn>
                )}
                <IconBtn type="button" onClick={handleReset} title={ui.resetTitle} aria-label={ui.resetTitle}>
                  ↺
                </IconBtn>
                <IconBtn
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    onClose();
                  }}
                  title={ui.closeTitle}
                  aria-label={ui.closeTitle}
                >
                  ✕
                </IconBtn>
              </HeaderActions>
            </ChatHeader>

            <LangBar>
              <LangPills>
                {SUPPORTED_LANGS.map((l) => (
                  <LangBtn
                    key={l.id}
                    type="button"
                    $active={langMode === l.id}
                    onClick={() => handleLangChange(l.id)}
                  >
                    {l.short}
                  </LangBtn>
                ))}
              </LangPills>
              <ActiveLangHint>
                {langMode === 'auto' ? `→ ${ui.langTag}` : ui.langTag}
              </ActiveLangHint>
            </LangBar>

            <QuickRow dir={ui.dir}>
              {ui.quickPrompts.map((q) => (
                <QuickChip key={q} type="button" onClick={() => sendMessage(q)}>
                  {q}
                </QuickChip>
              ))}
            </QuickRow>

            <MessagesArea>
              {messages.map((msg, idx) => {
                const isLast = idx === messages.length - 1;
                const dir = hasArabic(msg.text) || msg.lang === 'ar' ? 'rtl' : 'ltr';
                const msgUi = UI_TEXT[msg.lang] || ui;
                return (
                  <MsgRow
                    key={msg.id}
                    $user={msg.sender === 'user'}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.16 }}
                  >
                    <Bubble $user={msg.sender === 'user'} $dir={dir}>
                      {renderFormattedText(msg.text)}
                    </Bubble>

                    {msg.sender === 'bot' && (
                      <MetaFooter>
                        <SourceBadge>
                          {getSourceBadgeText(msg, msgUi)}
                          {typeof msg.latencyMs === 'number' ? ` · ${msg.latencyMs}ms` : ''}
                        </SourceBadge>
                        {speechSupported && (
                          <SpeakBtn
                            type="button"
                            $speaking={speakingId === msg.id}
                            onClick={() => speakMessage(msg)}
                            title={speakingId === msg.id ? msgUi.stopSpeakTitle : msgUi.speakTitle}
                          >
                            {speakingId === msg.id ? '⏹ Stop' : '🔊'}
                          </SpeakBtn>
                        )}
                      </MetaFooter>
                    )}

                    {msg.actions && msg.actions.length > 0 && (
                      <ActionChips dir={dir}>
                        {msg.actions.map((action) =>
                          action.type === 'link' ? (
                            <ActionLink
                              key={`${msg.id}-${action.label}`}
                              href={action.url}
                              target={action.url.startsWith('mailto:') ? undefined : '_blank'}
                              rel={action.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                            >
                              {action.label}
                            </ActionLink>
                          ) : (
                            <ActionBtn
                              key={`${msg.id}-${action.label}`}
                              type="button"
                              onClick={() => handleAction(action.target)}
                            >
                              {action.label}
                            </ActionBtn>
                          )
                        )}
                      </ActionChips>
                    )}

                    {msg.sender === 'bot' && isLast && !isLoading && msg.followUps && (
                      <FollowUpRow dir={dir}>
                        {msg.followUps.map((f) => (
                          <FollowUpBtn key={f} type="button" onClick={() => sendMessage(f)}>
                            {f}
                          </FollowUpBtn>
                        ))}
                      </FollowUpRow>
                    )}
                  </MsgRow>
                );
              })}

              {isLoading && (
                <MsgRow initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <TypingBubble aria-label="Searching">
                    <span className="dots">
                      <span />
                      <span />
                      <span />
                    </span>
                    <span>{loadingKind === 'local' ? ui.typing : ui.searching}</span>
                  </TypingBubble>
                </MsgRow>
              )}

              <div ref={messagesEndRef} />
            </MessagesArea>

            <InputBar onSubmit={handleSubmit}>
              <WebToggle
                type="button"
                $active={forceWeb}
                onClick={() => setForceWeb((v) => !v)}
                title={forceWeb ? ui.webToggleOn : ui.webToggleOff}
                aria-pressed={forceWeb}
              >
                <span>🌐</span>
                <span>{ui.webLabel}</span>
              </WebToggle>
              <ChatInput
                ref={inputRef}
                type="text"
                value={input}
                $dir={hasArabic(input) ? 'rtl' : ui.dir}
                onChange={(e) => setInput(e.target.value)}
                placeholder={ui.placeholder}
                maxLength={260}
                aria-label="Ask Robo a question"
              />
              <SendBtn
                type="submit"
                disabled={!input.trim() || isLoading}
                whileTap={{ scale: 0.92 }}
                aria-label="Send message"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
              </SendBtn>
            </InputBar>
          </ChatWindow>
        </>
      )}
    </AnimatePresence>
  );
};

export default RobotChatbot;
