import React, { useState, useRef, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import {
  QUICK_PROMPTS,
  WELCOME_MESSAGE,
  getBotReply,
} from '../data/youssefBotKnowledge';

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
  width: min(410px, calc(100vw - 2rem));
  height: min(610px, calc(100vh - 3rem));
  z-index: 260;
  display: flex;
  flex-direction: column;
  border-radius: 24px;
  overflow: hidden;
  background: rgba(9, 13, 32, 0.94);
  backdrop-filter: blur(22px);
  -webkit-backdrop-filter: blur(22px);
  border: 1px solid rgba(145, 94, 255, 0.36);
  box-shadow: 0 28px 80px rgba(0, 0, 0, 0.65), 0 0 40px rgba(145, 94, 255, 0.18);

  @media (max-width: 520px) {
    right: 0.75rem;
    left: 0.75rem;
    bottom: 0.75rem;
    width: auto;
    height: min(82vh, 620px);
    border-radius: 22px;
  }
`;

const ChatHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.15rem;
  background: linear-gradient(120deg, rgba(145, 94, 255, 0.22), rgba(0, 171, 250, 0.16));
  border-bottom: 1px solid rgba(148, 163, 255, 0.18);
`;

const BotIdentity = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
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
    font-size: 1rem;
    font-weight: 700;
    color: var(--text-primary);
    line-height: 1.2;
  }

  span {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: #7af0df;
  }
`;

const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4rem;
`;

const IconBtn = styled.button`
  width: 32px;
  height: 32px;
  border-radius: 10px;
  border: 1px solid rgba(148, 163, 255, 0.2);
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-secondary);
  font-size: 0.92rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    color: #fff;
    border-color: var(--accent-cyan);
    background: rgba(0, 171, 250, 0.16);
  }
`;

const QuickRow = styled.div`
  display: flex;
  gap: 0.45rem;
  padding: 0.7rem 1rem 0.65rem;
  overflow-x: auto;
  border-bottom: 1px solid rgba(148, 163, 255, 0.1);
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const QuickChip = styled.button`
  flex-shrink: 0;
  padding: 0.36rem 0.78rem;
  border-radius: 999px;
  border: 1px solid rgba(145, 94, 255, 0.32);
  background: rgba(145, 94, 255, 0.1);
  color: #e4e9ff;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: var(--accent-cyan);
    background: rgba(0, 171, 250, 0.18);
  }
`;

const MessagesArea = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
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
  gap: 0.45rem;
`;

const Bubble = styled.div`
  max-width: 88%;
  padding: 0.78rem 0.98rem;
  border-radius: ${(props) =>
    props.$user ? '16px 16px 4px 16px' : '16px 16px 16px 4px'};
  background: ${(props) =>
    props.$user
      ? 'linear-gradient(120deg, #915eff, #5b8cff 55%, #00abfa)'
      : 'rgba(20, 27, 58, 0.88)'};
  border: ${(props) =>
    props.$user ? 'none' : '1px solid rgba(148, 163, 255, 0.18)'};
  color: #f4f6ff;
  font-size: 0.89rem;
  line-height: 1.56;
  white-space: pre-wrap;
  word-break: break-word;

  strong {
    color: ${(props) => (props.$user ? '#ffffff' : '#7fd8ff')};
    font-weight: 600;
  }

  em {
    color: #c7d0f0;
    font-style: italic;
  }
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid rgba(148, 163, 255, 0.2);
  margin: 0.55rem 0;
`;

const ActionChips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  max-width: 92%;
`;

const ActionBtn = styled.button`
  padding: 0.36rem 0.78rem;
  border-radius: 10px;
  border: 1px solid rgba(0, 171, 250, 0.4);
  background: rgba(0, 171, 250, 0.12);
  color: #8ee0ff;
  font-family: var(--font-mono);
  font-size: 0.73rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: linear-gradient(120deg, rgba(145, 94, 255, 0.45), rgba(0, 171, 250, 0.35));
    color: #fff;
    border-color: rgba(145, 94, 255, 0.6);
  }
`;

const ActionLink = styled.a`
  padding: 0.36rem 0.78rem;
  border-radius: 10px;
  border: 1px solid rgba(145, 94, 255, 0.42);
  background: rgba(145, 94, 255, 0.14);
  color: #d6c8ff;
  font-family: var(--font-mono);
  font-size: 0.73rem;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.2s ease;

  &:hover {
    background: linear-gradient(120deg, rgba(145, 94, 255, 0.5), rgba(0, 171, 250, 0.35));
    color: #fff;
  }
`;

const FollowUpRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  max-width: 92%;
`;

const FollowUpBtn = styled.button`
  padding: 0.26rem 0.65rem;
  border-radius: 999px;
  border: 1px dashed rgba(148, 163, 255, 0.3);
  background: transparent;
  color: var(--text-secondary);
  font-size: 0.74rem;
  cursor: pointer;
  transition: all 0.2s ease;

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
  gap: 5px;
  padding: 0.75rem 1rem;
  border-radius: 16px 16px 16px 4px;
  background: rgba(20, 27, 58, 0.88);
  border: 1px solid rgba(148, 163, 255, 0.18);

  span {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #00abfa;
    animation: ${dotBounce} 1.2s ease-in-out infinite;
  }

  span:nth-child(2) { animation-delay: 0.18s; background: #915eff; }
  span:nth-child(3) { animation-delay: 0.36s; }
`;

const InputBar = styled.form`
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.8rem 0.9rem;
  border-top: 1px solid rgba(148, 163, 255, 0.14);
  background: rgba(5, 8, 22, 0.75);
`;

const ChatInput = styled.input`
  flex: 1;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(148, 163, 255, 0.2);
  border-radius: 12px;
  padding: 0.68rem 0.9rem;
  color: #f4f6ff;
  font-family: var(--font-body);
  font-size: 0.9rem;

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
  width: 42px;
  height: 42px;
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

// Safe inline markdown renderer (**bold**, *italic*, --- dividers) without dangerouslySetInnerHTML
const renderFormattedText = (text) => {
  const blocks = text.split('\n---\n');
  return blocks.map((block, bIdx) => (
    <React.Fragment key={bIdx}>
      {bIdx > 0 && <Divider />}
      {block.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={i}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith('*') && part.endsWith('*')) {
          return <em key={i}>{part.slice(1, -1)}</em>;
        }
        return <React.Fragment key={i}>{part}</React.Fragment>;
      })}
    </React.Fragment>
  ));
};

const RobotChatbot = ({ isOpen, onClose, onNavigate }) => {
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      const focusTimer = setTimeout(() => inputRef.current?.focus(), 200);
      const handleKey = (e) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKey);
      return () => {
        clearTimeout(focusTimer);
        window.removeEventListener('keydown', handleKey);
      };
    }
    return undefined;
  }, [isOpen, onClose]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg = { id: `u-${Date.now()}`, sender: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const delay = 420 + Math.min(280, trimmed.length * 8);
    timerRef.current = setTimeout(() => {
      const reply = getBotReply(trimmed);
      setMessages((prev) => [
        ...prev,
        { id: `b-${Date.now()}`, sender: 'bot', ...reply },
      ]);
      setIsTyping(false);
    }, delay);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsTyping(false);
    setMessages([WELCOME_MESSAGE]);
    setInput('');
  };

  const handleAction = (target) => {
    if (onNavigate) onNavigate(target);
    if (window.innerWidth < 768) {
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
            onClick={onClose}
          />
          <ChatWindow
            role="dialog"
            aria-label="Chat with Robo about Youssef"
            initial={{ opacity: 0, y: 32, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          >
            <ChatHeader>
              <BotIdentity>
                <BotAvatar>🤖</BotAvatar>
                <BotMeta>
                  <h4>Robo · Youssef's Guide</h4>
                  <span>● Online · Ask anything</span>
                </BotMeta>
              </BotIdentity>
              <HeaderActions>
                <IconBtn type="button" onClick={handleReset} title="Reset chat" aria-label="Reset chat">
                  ↺
                </IconBtn>
                <IconBtn type="button" onClick={onClose} title="Close chat" aria-label="Close chat">
                  ✕
                </IconBtn>
              </HeaderActions>
            </ChatHeader>

            <QuickRow>
              {QUICK_PROMPTS.map((q) => (
                <QuickChip key={q} type="button" onClick={() => sendMessage(q)}>
                  {q}
                </QuickChip>
              ))}
            </QuickRow>

            <MessagesArea>
              {messages.map((msg, idx) => {
                const isLast = idx === messages.length - 1;
                return (
                  <MsgRow
                    key={msg.id}
                    $user={msg.sender === 'user'}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22 }}
                  >
                    <Bubble $user={msg.sender === 'user'}>
                      {renderFormattedText(msg.text)}
                    </Bubble>

                    {msg.actions && msg.actions.length > 0 && (
                      <ActionChips>
                        {msg.actions.map((action) =>
                          action.type === 'link' ? (
                            <ActionLink
                              key={action.label}
                              href={action.url}
                              target={action.url.startsWith('mailto:') ? undefined : '_blank'}
                              rel={action.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                            >
                              {action.label}
                            </ActionLink>
                          ) : (
                            <ActionBtn
                              key={action.label}
                              type="button"
                              onClick={() => handleAction(action.target)}
                            >
                              {action.label}
                            </ActionBtn>
                          )
                        )}
                      </ActionChips>
                    )}

                    {msg.sender === 'bot' && isLast && !isTyping && msg.followUps && (
                      <FollowUpRow>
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

              {isTyping && (
                <MsgRow initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <TypingBubble aria-label="Robo is typing">
                    <span />
                    <span />
                    <span />
                  </TypingBubble>
                </MsgRow>
              )}

              <div ref={messagesEndRef} />
            </MessagesArea>

            <InputBar onSubmit={handleSubmit}>
              <ChatInput
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Youssef's skills, projects..."
                maxLength={240}
                aria-label="Type your question about Youssef"
              />
              <SendBtn
                type="submit"
                disabled={!input.trim() || isTyping}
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
