import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import profilePhoto from '../assets/youssef-profile.jpg';

const pulseDot = keyframes`
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.35); opacity: 0.5; }
`;

const spinSlow = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const HomeSection = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 7.5rem 2rem 3.5rem;
  position: relative;
  overflow: hidden;
`;

const ContentWrapper = styled(motion.div)`
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  align-items: center;
  max-width: 1180px;
  width: 100%;

  @media (min-width: 920px) {
    grid-template-columns: 1.22fr 0.88fr;
    gap: 4rem;
  }
`;

const TextContent = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  z-index: 2;

  @media (max-width: 919px) {
    align-items: center;
    text-align: center;
    order: 2;
  }
`;

const StatusPill = styled(motion.div)`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.45rem 1.05rem;
  border-radius: 999px;
  background: rgba(45, 212, 191, 0.1);
  border: 1px solid rgba(45, 212, 191, 0.35);
  font-family: var(--font-mono);
  font-size: 0.77rem;
  color: #a9f7eb;
  letter-spacing: 0.03em;
  margin-bottom: 1.4rem;
  backdrop-filter: blur(10px);
`;

const LiveDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #2dd4bf;
  box-shadow: 0 0 12px rgba(45, 212, 191, 0.85);
  animation: ${pulseDot} 2s ease-in-out infinite;
`;

const MainHeading = styled(motion.h1)`
  font-size: clamp(2.55rem, 5.8vw, 4.6rem);
  font-weight: 800;
  line-height: 1.07;
  margin-bottom: 1.1rem;
  color: var(--text-primary);
`;

const RoleTicker = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 2.3rem;
  margin-bottom: 1.25rem;
  font-family: var(--font-mono);
  font-size: clamp(0.92rem, 2vw, 1.18rem);
  color: var(--accent-cyan);
`;

const RolePrefix = styled.span`
  color: var(--text-muted);
`;

const Description = styled(motion.p)`
  font-size: 1.04rem;
  color: var(--text-secondary);
  line-height: 1.76;
  max-width: 590px;
  margin-bottom: 1.6rem;

  strong {
    color: var(--text-primary);
    font-weight: 600;
  }
`;

const ProofStrip = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 2rem;

  @media (max-width: 919px) {
    justify-content: center;
  }
`;

const ProofChip = styled.span`
  font-family: var(--font-mono);
  font-size: 0.75rem;
  padding: 0.34rem 0.78rem;
  border-radius: 8px;
  background: rgba(13, 19, 44, 0.68);
  border: 1px solid rgba(148, 163, 255, 0.2);
  color: #cfd8f7;
`;

const ButtonRow = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
  margin-bottom: 2rem;

  @media (max-width: 919px) {
    justify-content: center;
  }
`;

const PrimaryButton = styled(motion.button)`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.9rem 1.85rem;
  border-radius: 14px;
  border: none;
  background: linear-gradient(120deg, #915eff, #5b8cff 55%, #00abfa);
  color: #ffffff;
  font-family: var(--font-body);
  font-size: 0.98rem;
  font-weight: 600;
  cursor: pointer;
  overflow: hidden;
  box-shadow: 0 12px 30px rgba(145, 94, 255, 0.38);

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(120deg, transparent, rgba(255, 255, 255, 0.26), transparent);
    transform: translateX(-100%);
    transition: transform 0.6s ease;
  }

  &:hover::after {
    transform: translateX(100%);
  }
`;

const SecondaryButton = styled(motion.button)`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.9rem 1.65rem;
  border-radius: 14px;
  border: 1px solid rgba(148, 163, 255, 0.28);
  background: rgba(13, 19, 44, 0.65);
  backdrop-filter: blur(12px);
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: 0.98rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.25s ease, background 0.25s ease;

  &:hover {
    border-color: var(--accent-cyan);
    background: rgba(0, 171, 250, 0.14);
  }
`;

const ChatButton = styled(motion.button)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.9rem 1.4rem;
  border-radius: 14px;
  border: 1px solid rgba(45, 212, 191, 0.38);
  background: rgba(45, 212, 191, 0.08);
  color: #a9f7eb;
  font-family: var(--font-body);
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.25s ease, background 0.25s ease;

  &:hover {
    border-color: rgba(45, 212, 191, 0.68);
    background: rgba(45, 212, 191, 0.16);
    color: #ffffff;
  }
`;

const SocialRow = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 0.7rem;
`;

const SocialIcon = styled(motion.a)`
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(148, 163, 255, 0.18);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
  transition: color 0.25s ease, border-color 0.25s ease, background 0.25s ease;

  &:hover {
    color: #ffffff;
    border-color: var(--accent-violet);
    background: rgba(145, 94, 255, 0.2);
  }

  svg {
    width: 19px;
    height: 19px;
  }
`;

const VisualSide = styled(motion.div)`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1.5rem;

  @media (max-width: 919px) {
    order: 1;
    padding: 0.5rem;
  }
`;

const HaloRing = styled.div`
  position: absolute;
  width: clamp(290px, 34vw, 410px);
  height: clamp(290px, 34vw, 410px);
  border-radius: 50%;
  background: conic-gradient(
    from 0deg,
    rgba(145, 94, 255, 0.5),
    rgba(0, 171, 250, 0.4),
    rgba(45, 212, 191, 0.25),
    rgba(145, 94, 255, 0.5)
  );
  filter: blur(44px);
  opacity: 0.58;
  animation: ${spinSlow} 18s linear infinite;
  pointer-events: none;
`;

const PortraitFrame = styled(motion.div)`
  position: relative;
  width: clamp(250px, 29vw, 355px);
  aspect-ratio: 3 / 4;
  border-radius: 30px;
  padding: 8px;
  background: linear-gradient(145deg, rgba(145, 94, 255, 0.72), rgba(0, 171, 250, 0.5), rgba(45, 212, 191, 0.35));
  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.62);

  .inner {
    width: 100%;
    height: 100%;
    border-radius: 23px;
    overflow: hidden;
    position: relative;
    background: #0b1026;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 14%;
    display: block;
    transition: transform 0.55s ease;
  }

  &:hover img {
    transform: scale(1.04);
  }
`;

const PortraitBadge = styled.div`
  position: absolute;
  bottom: 14px;
  left: 14px;
  right: 14px;
  padding: 0.65rem 0.9rem;
  border-radius: 14px;
  background: rgba(5, 8, 22, 0.78);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(148, 163, 255, 0.25);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;

  .name {
    font-family: var(--font-display);
    font-size: 0.9rem;
    font-weight: 700;
    color: #fff;
  }

  .sub {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: #7af0df;
  }
`;

const FloatingChip = styled(motion.div)`
  position: absolute;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.55rem 0.95rem;
  border-radius: 12px;
  background: rgba(11, 16, 38, 0.88);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(148, 163, 255, 0.26);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--text-primary);
  white-space: nowrap;
  z-index: 3;

  @media (max-width: 560px) {
    display: none;
  }
`;

const ScrollIndicator = styled(motion.button)`
  margin-top: 2rem;
  background: none;
  border: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;

  &:hover {
    color: var(--text-primary);
  }
`;

const MouseOutline = styled.span`
  width: 22px;
  height: 36px;
  border-radius: 999px;
  border: 1.5px solid rgba(148, 163, 255, 0.45);
  position: relative;
  display: flex;
  justify-content: center;
  padding-top: 6px;
`;

const ROLES = [
  'Events Specialist @ BA PSC',
  'IT & AV Organizer @ Icom Group',
  'Data Science & Big Data (Spark)',
  'Web, 3D & AI Developer',
];

const Home = ({ onProjectsClick, onContactClick, onOpenChat }) => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { delayChildren: 0.1, staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { y: 22, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 115, damping: 18 },
    },
  };

  return (
    <HomeSection id="home">
      <ContentWrapper
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <TextContent>
          <StatusPill variants={itemVariants}>
            <LiveDot />
            Open to Internships, Freelance &amp; Tech Roles
          </StatusPill>

          <MainHeading variants={itemVariants}>
            Hi, I'm <span className="gradient-text">Youssef</span>
            <br />
            Data, Events &amp; Code.
          </MainHeading>

          <RoleTicker variants={itemVariants}>
            <RolePrefix>&gt;</RolePrefix>
            <AnimatePresence mode="wait">
              <motion.span
                key={ROLES[roleIndex]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
              >
                {ROLES[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </RoleTicker>

          <Description variants={itemVariants}>
            Third-year <strong>Data Science student</strong> turning complex data and big ideas
            into real products — from <strong>WARC/Spark Big Data pipelines</strong> and ML models
            to <strong>interactive 3D web apps</strong> and large-scale tech events at{' '}
            <strong>Bibliotheca Alexandrina</strong> and <strong>Icom Group</strong>.
          </Description>

          <ProofStrip variants={itemVariants}>
            <ProofChip>15 Public Repos</ProofChip>
            <ProofChip>8 Live Demos</ProofChip>
            <ProofChip>BA PSC · NTI · Icom</ProofChip>
            <ProofChip>OREC 2026 Head Judge</ProofChip>
          </ProofStrip>

          <ButtonRow variants={itemVariants}>
            <PrimaryButton
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onContactClick}
            >
              Hire / Let's Talk <span>→</span>
            </PrimaryButton>
            <SecondaryButton
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onProjectsClick}
            >
              Explore Projects <span>↓</span>
            </SecondaryButton>
            {onOpenChat && (
              <ChatButton
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenChat}
              >
                🤖 Ask AI
              </ChatButton>
            )}
          </ButtonRow>

          <SocialRow variants={itemVariants}>
            <SocialIcon
              href="https://github.com/Y1522"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3 }}
              aria-label="GitHub Profile"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </SocialIcon>
            <SocialIcon
              href="https://www.linkedin.com/in/youssef-sayed-1459362b6?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3 }}
              aria-label="LinkedIn Profile"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
              </svg>
            </SocialIcon>
            <SocialIcon
              href="https://wa.me/201204385018"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3 }}
              aria-label="WhatsApp"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </SocialIcon>
            <SocialIcon
              href="mailto:youssefssayed5@gmail.com"
              whileHover={{ y: -3 }}
              aria-label="Send Email"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </SocialIcon>
          </SocialRow>
        </TextContent>

        <VisualSide variants={itemVariants}>
          <HaloRing />
          <PortraitFrame
            className="float-animation"
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            <div className="inner">
              <img src={profilePhoto} alt="Youssef Sayed in black suit and tie" />
              <PortraitBadge>
                <span className="name">Youssef Sayed</span>
                <span className="sub">Alexandria, EG</span>
              </PortraitBadge>
            </div>
          </PortraitFrame>

          <FloatingChip
            style={{ top: '10%', left: '-2%' }}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span style={{ color: '#2dd4bf' }}>●</span> Spark · Hadoop · WARC
          </FloatingChip>

          <FloatingChip
            style={{ top: '46%', right: '-6%' }}
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span style={{ color: '#00abfa' }}>●</span> Python · AI / ML
          </FloatingChip>

          <FloatingChip
            style={{ bottom: '15%', left: '-4%' }}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span style={{ color: '#915eff' }}>●</span> React · Three.js
          </FloatingChip>
        </VisualSide>
      </ContentWrapper>

      <ScrollIndicator
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <MouseOutline>
          <motion.span
            style={{
              width: 3,
              height: 7,
              borderRadius: 999,
              background: '#00abfa',
            }}
            animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
        </MouseOutline>
        <span>Scroll</span>
      </ScrollIndicator>
    </HomeSection>
  );
};

export default Home;
