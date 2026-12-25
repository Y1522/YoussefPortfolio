import React, { useState, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Canvas } from '@react-three/fiber';
import ContactBear from './ContactBear';

const IDLE_MESSAGES = [
  "Hi there! I'm Beary — nice to meet you! 🐻",
  "Drop a message and Youssef will get back quickly! ⚡",
  "Hover the Email, Phone, or Location cards to see tips! ✨",
  "From Alexandria to anywhere — let's build something cool! 🚀",
  "Questions, ideas, or collaborations? Reach out! 🤝",
];

const INFO_MESSAGES = {
  email: 'Perfect for detailed project discussions and collaborations! 📧',
  phone: 'Prefer a quick chat? Message Youssef directly on WhatsApp! 💬',
  location: 'Alexandria, Egypt — by the Mediterranean Sea! 🌊',
  social: "Whoa! Too much awesomeness — covering my eyes! 🙈",
};

const HIGHLIGHTS = ['Youssef', 'Alexandria', 'WhatsApp', 'Beary', 'awesomeness', 'collaborations'];

const renderHighlightedText = (text) => {
  const pattern = new RegExp(`(${HIGHLIGHTS.join('|')})`, 'gi');
  const parts = text.split(pattern);
  return parts.map((part, idx) =>
    HIGHLIGHTS.some((word) => word.toLowerCase() === part.toLowerCase()) ? (
      <span key={idx} className="highlight">
        {part}
      </span>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
};

const ContactSection = styled.section`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 6rem 2rem 6rem;
  position: relative;
  scroll-margin-top: 80px;
`;

const ContentContainer = styled.div`
  max-width: 1180px;
  width: 100%;
`;

const SectionHeader = styled(motion.div)`
  text-align: center;
  margin-bottom: 3rem;
`;

const Eyebrow = styled.span`
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent-cyan);
  background: rgba(0, 171, 250, 0.1);
  border: 1px solid rgba(0, 171, 250, 0.28);
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  margin-bottom: 1rem;
`;

const SectionTitle = styled.h2`
  font-size: clamp(2.1rem, 4.5vw, 3.4rem);
  font-weight: 700;
  color: var(--text-primary);

  span {
    background: var(--gradient-brand);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;

  @media (min-width: 900px) {
    grid-template-columns: 1.15fr 0.95fr;
    align-items: start;
  }
`;

const GlassPanel = styled(motion.div)`
  background: var(--surface-glass);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 2.2rem;
  box-shadow: var(--shadow-glass);
`;

const PanelTitle = styled.h3`
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.35rem;
`;

const PanelSubtitle = styled.p`
  font-size: 0.92rem;
  color: var(--text-secondary);
  margin-bottom: 1.6rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
`;

const FieldLabel = styled.label`
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--text-secondary);
  letter-spacing: 0.04em;
`;

const InputRow = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.15rem;

  @media (min-width: 560px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const FormInput = styled.input`
  width: 100%;
  background: rgba(5, 8, 22, 0.55);
  border: 1px solid rgba(148, 163, 255, 0.18);
  border-radius: 12px;
  padding: 0.85rem 1rem;
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: 0.95rem;
  transition: border-color 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;

  &:focus {
    outline: none;
    border-color: var(--accent-cyan);
    box-shadow: 0 0 0 3px rgba(0, 171, 250, 0.16);
    background: rgba(5, 8, 22, 0.78);
  }

  &::placeholder {
    color: var(--text-muted);
  }
`;

const FormTextarea = styled(FormInput).attrs({ as: 'textarea' })`
  min-height: 140px;
  resize: vertical;
`;

const ChannelToggle = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
  padding: 0.35rem;
  border-radius: 12px;
  background: rgba(5, 8, 22, 0.55);
  border: 1px solid rgba(148, 163, 255, 0.16);
`;

const ChannelBtn = styled.button`
  padding: 0.6rem 1rem;
  border-radius: 9px;
  border: 1px solid
    ${(props) => (props.$active ? 'rgba(0, 171, 250, 0.48)' : 'transparent')};
  background: ${(props) =>
    props.$active
      ? 'linear-gradient(120deg, rgba(145, 94, 255, 0.38), rgba(0, 171, 250, 0.28))'
      : 'transparent'};
  color: ${(props) => (props.$active ? '#ffffff' : 'var(--text-secondary)')};
  font-family: var(--font-body);
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
`;

const SubmitButton = styled(motion.button)`
  margin-top: 0.4rem;
  width: 100%;
  padding: 0.95rem 1.8rem;
  border-radius: 14px;
  border: none;
  background: linear-gradient(120deg, #915eff, #5b8cff 55%, #00abfa);
  color: #ffffff;
  font-family: var(--font-body);
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 12px 28px rgba(145, 94, 255, 0.35);
`;

const RightColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const BearStage = styled(motion.div)`
  background: var(--surface-glass);
  backdrop-filter: blur(18px);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 1.25rem 1.25rem 0.75rem;
  box-shadow: var(--shadow-glass);
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 50% 60%, rgba(145, 94, 255, 0.16), transparent 65%);
    pointer-events: none;
  }
`;

const SpeechBubble = styled.div`
  position: relative;
  z-index: 2;
  background: rgba(5, 8, 22, 0.85);
  border: 1px solid rgba(145, 94, 255, 0.36);
  border-radius: 16px;
  padding: 0.75rem 1.15rem;
  font-size: 0.9rem;
  color: var(--text-primary);
  text-align: center;
  line-height: 1.45;
  max-width: 96%;
  min-height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;

  .highlight {
    background: var(--gradient-brand);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    font-weight: 700;
  }
`;

const BearCanvasWrap = styled.div`
  width: 100%;
  height: 180px;
  position: relative;
  z-index: 1;
`;

const InfoList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
`;

const InfoCard = styled(motion.div)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.1rem 1.25rem;
  border-radius: 16px;
  background: var(--surface-glass);
  backdrop-filter: blur(14px);
  border: 1px solid var(--border-subtle);
  transition: border-color 0.25s ease, transform 0.25s ease;

  &:hover {
    border-color: rgba(145, 94, 255, 0.45);
    transform: translateY(-2px);
  }
`;

const InfoLeft = styled.a`
  display: flex;
  align-items: center;
  gap: 0.95rem;
  text-decoration: none;
  color: inherit;
  min-width: 0;
  flex: 1;
`;

const IconCircle = styled.div`
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 12px;
  background: linear-gradient(135deg, rgba(145, 94, 255, 0.35), rgba(0, 171, 250, 0.28));
  border: 1px solid rgba(148, 163, 255, 0.28);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;

  svg {
    width: 20px;
    height: 20px;
  }
`;

const InfoMeta = styled.div`
  min-width: 0;

  h4 {
    font-size: 0.9rem;
    color: var(--text-muted);
    font-weight: 500;
    margin-bottom: 0.1rem;
  }

  p {
    font-size: 0.96rem;
    color: var(--text-primary);
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

const CopyBtn = styled.button`
  flex-shrink: 0;
  padding: 0.38rem 0.7rem;
  border-radius: 8px;
  border: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-secondary);
  font-family: var(--font-mono);
  font-size: 0.74rem;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    color: #fff;
    border-color: var(--accent-cyan);
    background: rgba(0, 171, 250, 0.15);
  }
`;

const SocialRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`;

const SocialPill = styled(motion.a)`
  flex: 1;
  min-width: 110px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  padding: 0.78rem 1rem;
  border-radius: 12px;
  background: var(--surface-glass);
  border: 1px solid var(--border-subtle);
  color: var(--text-primary);
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 600;
  transition: border-color 0.22s ease, background 0.22s ease;

  &:hover {
    border-color: var(--accent-violet);
    background: rgba(145, 94, 255, 0.18);
  }

  svg {
    width: 18px;
    height: 18px;
  }
`;

const Toast = styled(motion.div)`
  position: fixed;
  bottom: 1.75rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 300;
  padding: 0.75rem 1.35rem;
  border-radius: 999px;
  background: rgba(11, 16, 38, 0.94);
  border: 1px solid rgba(0, 171, 250, 0.45);
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.5);
  color: var(--text-primary);
  font-family: var(--font-mono);
  font-size: 0.84rem;
`;

const Contact = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [sendMethod, setSendMethod] = useState('whatsapp');
  const [coverEyes, setCoverEyes] = useState(false);
  const [bearMessage, setBearMessage] = useState(IDLE_MESSAGES[0]);
  const [isCustomMessage, setIsCustomMessage] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2400);
  }, []);

  useEffect(() => {
    if (isCustomMessage || coverEyes) return;
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % IDLE_MESSAGES.length;
      setBearMessage(IDLE_MESSAGES[index]);
    }, 4500);
    return () => clearInterval(interval);
  }, [isCustomMessage, coverEyes]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (sendMethod === 'whatsapp') {
      const text = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject}\n\nMessage: ${formData.message}`
      );
      window.open(`https://wa.me/201204385018?text=${text}`, '_blank', 'noopener,noreferrer');
      showToast('Opening WhatsApp with your message!');
    } else {
      const subject = encodeURIComponent(formData.subject);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      );
      window.open(`mailto:youssefssayed5@gmail.com?subject=${subject}&body=${body}`, '_blank', 'noopener,noreferrer');
      showToast('Opening your email client!');
    }
  };

  const handleCopy = (value, label) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    showToast(`Copied ${label} to clipboard!`);
  };

  const contactItems = [
    {
      id: 'email',
      title: 'Email',
      text: 'youssefssayed5@gmail.com',
      href: 'mailto:youssefssayed5@gmail.com',
      copyable: true,
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      id: 'phone',
      title: 'Phone / WhatsApp',
      text: '+20 1204385018',
      href: 'https://wa.me/201204385018',
      copyable: true,
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
    },
    {
      id: 'location',
      title: 'Location',
      text: 'Alex, Egypt',
      href: 'https://maps.google.com/?q=Alexandria,Egypt',
      copyable: false,
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ];

  const socials = [
    {
      label: 'GitHub',
      url: 'https://github.com/Y1522',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      ),
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/youssef-sayed-1459362b6?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
        </svg>
      ),
    },
    {
      label: 'Facebook',
      url: 'https://www.facebook.com/profile.php?id=100046510189783',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
        </svg>
      ),
    },
  ];

  return (
    <ContactSection id="contact" ref={ref}>
      <ContentContainer>
        <SectionHeader
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <Eyebrow>03 · Get In Touch</Eyebrow>
          <SectionTitle>
            Connect <span>With Me</span>
          </SectionTitle>
        </SectionHeader>

        <ContactGrid>
          <GlassPanel
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <PanelTitle>Send a Message</PanelTitle>
            <PanelSubtitle>
              Have a project idea, internship opportunity, or question? Choose WhatsApp or Email.
            </PanelSubtitle>

            <Form onSubmit={handleSubmit}>
              <InputRow>
                <FieldGroup>
                  <FieldLabel htmlFor="contact-name">Your Name</FieldLabel>
                  <FormInput
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    required
                    minLength={2}
                    maxLength={50}
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </FieldGroup>

                <FieldGroup>
                  <FieldLabel htmlFor="contact-email">Your Email</FieldLabel>
                  <FormInput
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </FieldGroup>
              </InputRow>

              <FieldGroup>
                <FieldLabel htmlFor="contact-subject">Subject</FieldLabel>
                <FormInput
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="Project collaboration / Question"
                  required
                  minLength={2}
                  maxLength={100}
                  value={formData.subject}
                  onChange={handleInputChange}
                />
              </FieldGroup>

              <FieldGroup>
                <FieldLabel htmlFor="contact-message">Message</FieldLabel>
                <FormTextarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me a bit about what you're working on..."
                  required
                  minLength={10}
                  maxLength={1000}
                  value={formData.message}
                  onChange={handleInputChange}
                />
              </FieldGroup>

              <FieldGroup>
                <FieldLabel>Send via</FieldLabel>
                <ChannelToggle>
                  <ChannelBtn
                    type="button"
                    $active={sendMethod === 'whatsapp'}
                    onClick={() => setSendMethod('whatsapp')}
                  >
                    WhatsApp
                  </ChannelBtn>
                  <ChannelBtn
                    type="button"
                    $active={sendMethod === 'email'}
                    onClick={() => setSendMethod('email')}
                  >
                    Email
                  </ChannelBtn>
                </ChannelToggle>
              </FieldGroup>

              <SubmitButton
                type="submit"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Send via {sendMethod === 'whatsapp' ? 'WhatsApp' : 'Email'} →
              </SubmitButton>
            </Form>
          </GlassPanel>

          <RightColumn>
            <BearStage
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.14 }}
            >
              <SpeechBubble>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={bearMessage}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22 }}
                  >
                    {renderHighlightedText(bearMessage)}
                  </motion.span>
                </AnimatePresence>
              </SpeechBubble>
              <BearCanvasWrap>
                <Canvas
                  dpr={[1, 1.8]}
                  camera={{ position: [0, 0.08, 4.6], fov: 46 }}
                  style={{ width: '100%', height: '100%', background: 'transparent' }}
                >
                  <ambientLight intensity={0.75} />
                  <pointLight position={[6, 6, 8]} intensity={0.65} />
                  <group scale={1.65}>
                    <ContactBear socialHover={coverEyes} />
                  </group>
                </Canvas>
              </BearCanvasWrap>
            </BearStage>

            <InfoList>
              {contactItems.map((item, idx) => (
                <InfoCard
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + idx * 0.07 }}
                  onMouseEnter={() => {
                    setIsCustomMessage(true);
                    setBearMessage(INFO_MESSAGES[item.id]);
                  }}
                  onMouseLeave={() => setIsCustomMessage(false)}
                >
                  <InfoLeft
                    href={item.href}
                    target={item.id === 'email' ? undefined : '_blank'}
                    rel={item.id === 'email' ? undefined : 'noopener noreferrer'}
                  >
                    <IconCircle>{item.icon}</IconCircle>
                    <InfoMeta>
                      <h4>{item.title}</h4>
                      <p>{item.text}</p>
                    </InfoMeta>
                  </InfoLeft>
                  {item.copyable && (
                    <CopyBtn
                      type="button"
                      onClick={() => handleCopy(item.text, item.title)}
                    >
                      Copy
                    </CopyBtn>
                  )}
                </InfoCard>
              ))}
            </InfoList>

            <SocialRow
              onMouseEnter={() => {
                setCoverEyes(true);
                setBearMessage(INFO_MESSAGES.social);
              }}
              onMouseLeave={() => {
                setCoverEyes(false);
                setIsCustomMessage(false);
                setBearMessage(IDLE_MESSAGES[0]);
              }}
            >
              {socials.map((social) => (
                <SocialPill
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.96 }}
                >
                  {social.icon}
                  <span>{social.label}</span>
                </SocialPill>
              ))}
            </SocialRow>
          </RightColumn>
        </ContactGrid>
      </ContentContainer>

      <AnimatePresence>
        {toast && (
          <Toast
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
          >
            {toast}
          </Toast>
        )}
      </AnimatePresence>
    </ContactSection>
  );
};

export default Contact;
