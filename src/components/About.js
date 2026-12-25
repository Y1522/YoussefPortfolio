import React, { useState, useEffect, useRef } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import RobotChatbot from './RobotChatbot';

const ROBOT_MESSAGES = [
  "Click me to chat about Youssef! 💬",
  "Ask me about his projects & skills! 🚀",
  "Go say hi to Beary in the contact section 🐻",
  "I'm Youssef's coding companion 🤖",
  "Ask me about his Data Science & AI work 📊",
  "Want to know about his Robotics roles? ⚡",
  "Tap me — I answer everything about Youssef! 😊",
];

const pulseCore = keyframes`
  0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(0, 171, 250, 0.7); }
  70% { transform: scale(1.04); box-shadow: 0 0 0 14px rgba(0, 171, 250, 0); }
  100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(0, 171, 250, 0); }
`;

const moveLeftArm = keyframes`
  0% { transform: rotate(12deg); }
  100% { transform: rotate(28deg); }
`;

const moveRightArm = keyframes`
  0% { transform: rotate(-12deg); }
  100% { transform: rotate(-28deg); }
`;

const moveLeftLeg = keyframes`
  0% { transform: rotate(-4deg); }
  100% { transform: rotate(4deg); }
`;

const moveRightLeg = keyframes`
  0% { transform: rotate(4deg); }
  100% { transform: rotate(-4deg); }
`;

const AboutSection = styled.section`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 6rem 2rem;
  position: relative;
`;

const ContentContainer = styled.div`
  max-width: 1180px;
  width: 100%;
`;

const SectionHeader = styled(motion.div)`
  text-align: center;
  margin-bottom: 3.5rem;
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

const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  margin-bottom: 2rem;

  @media (min-width: 900px) {
    grid-template-columns: 1.2fr 0.85fr;
  }
`;

const GlassCard = styled(motion.div)`
  background: var(--surface-glass);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 2.25rem;
  box-shadow: var(--shadow-glass);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at top left, rgba(145, 94, 255, 0.1), transparent 55%);
    pointer-events: none;
  }
`;

const Paragraph = styled.p`
  color: var(--text-secondary);
  font-size: 1.02rem;
  line-height: 1.78;
  margin-bottom: 1.35rem;
  position: relative;
`;

const SkillsTitle = styled.h3`
  font-size: 1rem;
  font-family: var(--font-mono);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-primary);
  margin: 1.75rem 0 1rem;
  position: relative;
`;

const SkillsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  position: relative;
`;

const SkillBadge = styled(motion.span)`
  background: rgba(145, 94, 255, 0.1);
  border: 1px solid rgba(145, 94, 255, 0.28);
  border-radius: 999px;
  padding: 0.45rem 0.95rem;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: #e4e9ff;
  cursor: default;
  transition: background 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    background: linear-gradient(120deg, rgba(145, 94, 255, 0.45), rgba(0, 171, 250, 0.35));
    border-color: rgba(0, 171, 250, 0.55);
    box-shadow: 0 6px 18px rgba(145, 94, 255, 0.28);
  }
`;

const RobotCard = styled(motion.div)`
  background: var(--surface-glass);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-glass);
  position: relative;
  overflow: hidden;
  min-height: 410px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  perspective: 1200px;
  cursor: pointer;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    border-color: rgba(0, 171, 250, 0.52);
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.48), 0 0 32px rgba(145, 94, 255, 0.2);
  }

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      radial-gradient(circle at 50% 42%, rgba(0, 171, 250, 0.18), transparent 58%),
      linear-gradient(rgba(148, 163, 255, 0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(148, 163, 255, 0.04) 1px, transparent 1px);
    background-size: 100% 100%, 34px 34px, 34px 34px;
    pointer-events: none;
  }
`;

const StageTag = styled.span`
  position: absolute;
  top: 1.15rem;
  left: 1.25rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-muted);
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  z-index: 2;

  span {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #2dd4bf;
  }
`;

const ChatPromptBadge = styled.span`
  position: absolute;
  top: 1.05rem;
  right: 1.15rem;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 0.38rem;
  padding: 0.32rem 0.75rem;
  border-radius: 999px;
  background: linear-gradient(120deg, rgba(145, 94, 255, 0.28), rgba(0, 171, 250, 0.22));
  border: 1px solid rgba(0, 171, 250, 0.45);
  font-family: var(--font-mono);
  font-size: 0.71rem;
  font-weight: 600;
  color: #e6f6ff;
  box-shadow: 0 4px 14px rgba(0, 171, 250, 0.22);
`;

const Robot = styled.div`
  position: relative;
  width: 190px;
  height: 290px;
  transform-style: preserve-3d;
  transition: transform 0.12s ease-out;
  will-change: transform;
  margin-top: -1rem;
  z-index: 2;
`;

const RobotHead = styled.div`
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 98px;
  height: 92px;
  border-radius: 36px;
  background: linear-gradient(135deg, #915eff, #6d4aff);
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.25);

  &::before {
    content: '';
    position: absolute;
    top: -14px;
    width: 6px;
    height: 16px;
    border-radius: 999px;
    background: linear-gradient(to top, #915eff, #00abfa);
    box-shadow: 0 0 10px rgba(0, 171, 250, 0.8);
  }

  &::after {
    content: '';
    position: absolute;
    width: 76px;
    height: 30px;
    background: #070b1a;
    border: 1px solid rgba(0, 171, 250, 0.35);
    border-radius: 12px;
    top: 26px;
  }
`;

const RobotEye = styled.div`
  position: absolute;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: #00abfa;
  box-shadow: 0 0 14px #00abfa;
  z-index: 2;

  &.left { left: 26px; top: 34px; }
  &.right { right: 26px; top: 34px; }

  &::after {
    content: '';
    position: absolute;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: #ffffff;
    top: 3px;
    left: 3px;
  }
`;

const RobotBody = styled.div`
  position: absolute;
  top: 98px;
  left: 50%;
  transform: translateX(-50%);
  width: 132px;
  height: 132px;
  background: linear-gradient(to bottom, #915eff, #5230a8);
  border-radius: 26px;
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0 18px 34px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.2);

  &::after {
    content: '';
    position: absolute;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: radial-gradient(circle, #7de2ff 0%, #00abfa 65%);
    box-shadow: 0 0 22px rgba(0, 171, 250, 0.8);
    animation: ${pulseCore} 2s infinite;
  }
`;

const RobotArm = styled.div`
  position: absolute;
  width: 26px;
  height: 88px;
  background: linear-gradient(to bottom, #915eff, #5b37b8);
  border-radius: 12px;
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.3);

  &.left {
    left: -30px;
    top: 16px;
    transform-origin: top center;
    animation: ${moveLeftArm} 2.6s ease-in-out infinite alternate;
  }

  &.right {
    right: -30px;
    top: 16px;
    transform-origin: top center;
    animation: ${moveRightArm} 2.6s ease-in-out infinite alternate;
  }
`;

const RobotLeg = styled.div`
  position: absolute;
  width: 30px;
  height: 76px;
  background: linear-gradient(to bottom, #5b37b8, #3d2182);
  border-radius: 12px;
  bottom: -66px;

  &.left {
    left: 26px;
    transform-origin: top center;
    animation: ${moveLeftLeg} 2.6s ease-in-out infinite alternate;
  }

  &.right {
    right: 26px;
    transform-origin: top center;
    animation: ${moveRightLeg} 2.6s ease-in-out infinite alternate;
  }
`;

const SpeechPill = styled.div`
  position: relative;
  z-index: 3;
  margin-top: 1.75rem;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.65rem 1.25rem;
  border-radius: 999px;
  background: rgba(11, 16, 38, 0.85);
  border: 1px solid rgba(145, 94, 255, 0.38);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.32);
  color: var(--text-primary);
  font-size: 0.9rem;
  font-weight: 500;
  text-align: center;
  max-width: 96%;
`;

const FocusGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
  margin-bottom: 2rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const FocusCard = styled(motion.div)`
  background: var(--surface-glass);
  backdrop-filter: blur(14px);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 1.5rem;
  transition: border-color 0.25s ease, transform 0.25s ease;

  &:hover {
    border-color: rgba(0, 171, 250, 0.45);
    transform: translateY(-4px);
  }
`;

const FocusIcon = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(135deg, rgba(145, 94, 255, 0.25), rgba(0, 171, 250, 0.2));
  border: 1px solid rgba(148, 163, 255, 0.24);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  margin-bottom: 1rem;
`;

const FocusTitle = styled.h4`
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.45rem;
`;

const FocusDesc = styled.p`
  font-size: 0.92rem;
  color: var(--text-secondary);
  line-height: 1.6;
`;

const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const StatCard = styled(motion.div)`
  text-align: center;
  padding: 1.75rem 1.25rem;
  border-radius: var(--radius-md);
  background: var(--surface-glass);
  backdrop-filter: blur(14px);
  border: 1px solid var(--border-subtle);
  transition: border-color 0.25s ease, transform 0.25s ease;

  &:hover {
    border-color: rgba(145, 94, 255, 0.45);
    transform: translateY(-4px);
  }
`;

const StatNumber = styled.h3`
  font-family: var(--font-display);
  font-size: clamp(2rem, 3.5vw, 2.75rem);
  font-weight: 700;
  margin-bottom: 0.35rem;
  background: var(--gradient-brand);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const StatLabel = styled.p`
  font-size: 0.88rem;
  color: var(--text-secondary);
`;

const InteractiveRobot = ({ onOpenChat }) => {
  const robotRef = useRef(null);
  const containerRef = useRef(null);
  const isHoveringRef = useRef(false);
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % ROBOT_MESSAGES.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let rafId = null;
    const handleMouseMove = (e) => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        if (robotRef.current && containerRef.current) {
          const rect = containerRef.current.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const nx = Math.max(-1.2, Math.min(1.2, (e.clientX - cx) / (rect.width / 2)));
          const ny = Math.max(-1.2, Math.min(1.2, (e.clientY - cy) / (rect.height / 2)));
          const mult = isHoveringRef.current ? 20 : 12;
          const scale = isHoveringRef.current ? 1.06 : 1;
          robotRef.current.style.transform = `rotateY(${nx * mult}deg) rotateX(${-ny * mult}deg) scale(${scale})`;
        }
        rafId = null;
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpenChat();
    }
  };

  return (
    <RobotCard
      ref={containerRef}
      role="button"
      tabIndex={0}
      aria-label="Open chat with Robo to ask anything about Youssef"
      onClick={onOpenChat}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => { isHoveringRef.current = true; }}
      onMouseLeave={() => { isHoveringRef.current = false; }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      whileTap={{ scale: 0.985 }}
    >
      <StageTag>
        <span /> robo.chat
      </StageTag>
      <ChatPromptBadge>💬 Click to chat</ChatPromptBadge>
      <Robot ref={robotRef}>
        <RobotHead>
          <RobotEye className="left" />
          <RobotEye className="right" />
        </RobotHead>
        <RobotBody>
          <RobotArm className="left" />
          <RobotArm className="right" />
          <RobotLeg className="left" />
          <RobotLeg className="right" />
        </RobotBody>
      </Robot>
      <SpeechPill>
        <AnimatePresence mode="wait">
          <motion.span
            key={msgIndex}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            {ROBOT_MESSAGES[msgIndex]}
          </motion.span>
        </AnimatePresence>
      </SpeechPill>
    </RobotCard>
  );
};

const About = ({ onNavigate }) => {
  const [chatOpen, setChatOpen] = useState(false);
  const [ref, inView] = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  const stats = [
    { prefix: '+', target: 2, suffix: '', label: 'Years Experience' },
    { prefix: '', target: 20, suffix: '+', label: 'Projects Completed' },
    { prefix: '', target: 13, suffix: '+', label: 'Technical Skills' },
    { prefix: '', target: 7, suffix: '', label: 'Roles & Activities' },
  ];

  const [counts, setCounts] = useState(stats.map(() => 0));

  const skills = [
    'Python', 'Java', 'JavaScript', 'C++ (Arduino)', 'CSS', 'HTML',
    'React', 'Three.js', 'Git & GitHub', 'Data Structures & Algorithms',
    'Problem Solving', 'AI & ML', 'IT', 'Robotics', 'Mindstorm',
  ];

  const focusAreas = [
    {
      icon: '📊',
      title: 'Data Science & Big Data',
      desc: 'End-to-end analytics pipelines, EDA, forecasting, machine learning, and Big Data tools like Hadoop & Spark.',
    },
    {
      icon: '💻',
      title: 'Modern & 3D Web',
      desc: 'Building fast, responsive, interactive web experiences with React, Three.js, Framer Motion, and clean UI systems.',
    },
    {
      icon: '🤖',
      title: 'Robotics & STEM Mentorship',
      desc: 'Teaching robotics, AI, coding & IoT, mentoring competition teams, and judging events like RoboCup & MRC.',
    },
  ];

  useEffect(() => {
    if (!inView) return;
    const targets = [2, 20, 13, 7];
    const duration = 1400;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setCounts(targets.map((val) => Math.round(eased * val)));
      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView]);

  return (
    <AboutSection id="about" ref={ref}>
      <ContentContainer>
        <SectionHeader
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <Eyebrow>01 · Introduction</Eyebrow>
          <SectionTitle>
            About <span>Me</span>
          </SectionTitle>
        </SectionHeader>

        <AboutGrid>
          <GlassCard
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <Paragraph>
              Hello! I'm Youssef, a technology enthusiast and third-year Data Science student at
              the Faculty of Computers and Data Science, Alexandria University. With a strong
              foundation in web development, robotics, artificial intelligence, machine learning,
              and IT, I am passionate about building innovative solutions that bridge the gap
              between ideas and real-world applications.
            </Paragraph>
            <Paragraph>
              For nearly three years, I have been dedicated to learning, experimenting, and creating
              projects that challenge my skills and expand my knowledge. I believe that great
              software is built on strong fundamentals, which is why I focus on applying data
              structures, algorithms, and efficient problem-solving techniques. Driven by
              curiosity and continuous improvement, I am always looking for new opportunities to
              learn, grow, and contribute to impactful technology-driven solutions.
            </Paragraph>
            <SkillsTitle>Core Toolkit</SkillsTitle>
            <SkillsContainer>
              {skills.map((skill, index) => (
                <SkillBadge
                  key={skill}
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.45) }}
                  whileHover={{ y: -2 }}
                >
                  {skill}
                </SkillBadge>
              ))}
            </SkillsContainer>
          </GlassCard>

          <InteractiveRobot onOpenChat={() => setChatOpen(true)} />
        </AboutGrid>

        <FocusGrid>
          {focusAreas.map((area, idx) => (
            <FocusCard
              key={area.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.2 + idx * 0.08 }}
            >
              <FocusIcon>{area.icon}</FocusIcon>
              <FocusTitle>{area.title}</FocusTitle>
              <FocusDesc>{area.desc}</FocusDesc>
            </FocusCard>
          ))}
        </FocusGrid>

        <StatsContainer>
          {stats.map((stat, index) => (
            <StatCard
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.07 }}
            >
              <StatNumber>
                {stat.prefix}{counts[index]}{stat.suffix}
              </StatNumber>
              <StatLabel>{stat.label}</StatLabel>
            </StatCard>
          ))}
        </StatsContainer>
      </ContentContainer>

      <RobotChatbot
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        onNavigate={onNavigate}
      />
    </AboutSection>
  );
};

export default About;
