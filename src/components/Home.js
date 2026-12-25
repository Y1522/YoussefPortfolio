import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import profilePhoto from '../assets/my foto ( cv).png';

const pulseDot = keyframes`
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.35); opacity: 0.55; }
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
  padding: 7.5rem 2rem 4.5rem;
  position: relative;
  overflow: hidden;
`;

const ContentWrapper = styled(motion.div)`
  display: grid;
  grid-template-columns: 1fr;
  gap: 3.5rem;
  align-items: center;
  max-width: 1180px;
  width: 100%;

  @media (min-width: 920px) {
    grid-template-columns: 1.25fr 0.85fr;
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
  padding: 0.45rem 1rem;
  border-radius: 999px;
  background: rgba(145, 94, 255, 0.12);
  border: 1px solid rgba(145, 94, 255, 0.34);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: #d4dbff;
  letter-spacing: 0.04em;
  margin-bottom: 1.5rem;
  backdrop-filter: blur(10px);
`;

const LiveDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #2dd4bf;
  box-shadow: 0 0 10px rgba(45, 212, 191, 0.8);
  animation: ${pulseDot} 2s ease-in-out infinite;
`;

const MainHeading = styled(motion.h1)`
  font-size: clamp(2.6rem, 6vw, 4.7rem);
  font-weight: 700;
  line-height: 1.08;
  margin-bottom: 1.15rem;
  color: var(--text-primary);
`;

const RoleTicker = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 2.3rem;
  margin-bottom: 1.4rem;
  font-family: var(--font-mono);
  font-size: clamp(0.95rem, 2vw, 1.2rem);
  color: var(--accent-cyan);
`;

const RolePrefix = styled.span`
  color: var(--text-muted);
`;

const Description = styled(motion.p)`
  font-size: 1.05rem;
  color: var(--text-secondary);
  line-height: 1.75;
  max-width: 580px;
  margin-bottom: 2.15rem;
`;

const ButtonRow = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 2.2rem;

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
  box-shadow: 0 12px 30px rgba(145, 94, 255, 0.35);

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(120deg, transparent, rgba(255, 255, 255, 0.25), transparent);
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
  padding: 0.9rem 1.75rem;
  border-radius: 14px;
  border: 1px solid rgba(148, 163, 255, 0.26);
  background: rgba(13, 19, 44, 0.6);
  backdrop-filter: blur(12px);
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: 0.98rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.25s ease, background 0.25s ease;

  &:hover {
    border-color: var(--accent-cyan);
    background: rgba(0, 171, 250, 0.12);
  }
`;

const SocialRow = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const SocialIcon = styled(motion.a)`
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(148, 163, 255, 0.16);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
  transition: color 0.25s ease, border-color 0.25s ease, background 0.25s ease;

  &:hover {
    color: #ffffff;
    border-color: var(--accent-violet);
    background: rgba(145, 94, 255, 0.18);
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
  width: clamp(280px, 34vw, 390px);
  height: clamp(280px, 34vw, 390px);
  border-radius: 50%;
  background: conic-gradient(
    from 0deg,
    rgba(145, 94, 255, 0.45),
    rgba(0, 171, 250, 0.35),
    rgba(45, 212, 191, 0.2),
    rgba(145, 94, 255, 0.45)
  );
  filter: blur(42px);
  opacity: 0.55;
  animation: ${spinSlow} 18s linear infinite;
  pointer-events: none;
`;

const PortraitFrame = styled(motion.div)`
  position: relative;
  width: clamp(240px, 28vw, 330px);
  aspect-ratio: 4 / 5;
  border-radius: 28px;
  padding: 10px;
  background: linear-gradient(145deg, rgba(145, 94, 255, 0.55), rgba(0, 171, 250, 0.35), rgba(13, 19, 44, 0.8));
  box-shadow: 0 30px 70px rgba(0, 0, 0, 0.55);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    border-radius: 20px;
    display: block;
    background: #0b1026;
  }
`;

const FloatingChip = styled(motion.div)`
  position: absolute;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.55rem 0.9rem;
  border-radius: 12px;
  background: rgba(11, 16, 38, 0.86);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(148, 163, 255, 0.24);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.42);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--text-primary);
  white-space: nowrap;
  z-index: 3;

  @media (max-width: 520px) {
    display: none;
  }
`;

const ScrollIndicator = styled(motion.button)`
  position: absolute;
  bottom: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
  background: none;
  border: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.45rem;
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
  'Data Science Student',
  'Big Data Intern @ NTI',
  'Web & 3D Developer',
  'Robotics Instructor',
];

const Home = ({ onProjectsClick, onContactClick }) => {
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
      transition: { delayChildren: 0.15, staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { y: 24, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 110, damping: 18 },
    },
  };

  const handleContact = () => {
    if (onContactClick) {
      onContactClick();
    } else {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleProjects = () => {
    if (onProjectsClick) {
      onProjectsClick();
    } else {
      document.getElementById('resume')?.scrollIntoView({ behavior: 'smooth' });
    }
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
            Alexandria, Egypt · Data Science & Tech
          </StatusPill>

          <MainHeading variants={itemVariants}>
            Hi, I'm <span className="gradient-text">Youssef</span>
            <br />
            Building with Data & Code.
          </MainHeading>

          <RoleTicker variants={itemVariants}>
            <RolePrefix>&gt;</RolePrefix>
            <AnimatePresence mode="wait">
              <motion.span
                key={ROLES[roleIndex]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                {ROLES[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </RoleTicker>

          <Description variants={itemVariants}>
            Passionate Data Science student with a keen interest in web development, robotics, and
            information technology. I enjoy creating innovative solutions, exploring new
            technologies, and applying data-driven insights to build impactful and user-focused
            projects.
          </Description>

          <ButtonRow variants={itemVariants}>
            <PrimaryButton
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleContact}
            >
              Let's Talk <span>→</span>
            </PrimaryButton>
            <SecondaryButton
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleProjects}
            >
              Explore Projects <span>↓</span>
            </SecondaryButton>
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
            whileHover={{ scale: 1.03, rotate: -1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            <img src={profilePhoto} alt="Youssef Sayed portrait" />
          </PortraitFrame>

          <FloatingChip
            style={{ top: '12%', left: '0%' }}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span style={{ color: '#00abfa' }}>●</span> Python · ML
          </FloatingChip>

          <FloatingChip
            style={{ bottom: '18%', right: '-2%' }}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span style={{ color: '#915eff' }}>●</span> React · Three.js
          </FloatingChip>
        </VisualSide>
      </ContentWrapper>

      <ScrollIndicator
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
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
