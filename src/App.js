import React, { useRef, Suspense, useEffect, useState, useMemo, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import styled from 'styled-components';

import Header from './components/Header';
import Home from './components/Home';
import OrgMarquee from './components/OrgMarquee';
import About from './components/About';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import RobotChatbot from './components/RobotChatbot';

const ScrollProgressBar = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #915eff, #5b8cff, #00abfa);
  transform-origin: 0%;
  z-index: 200;
  box-shadow: 0 0 12px rgba(0, 171, 250, 0.7);
`;

const MainContent = styled.main`
  position: relative;
  z-index: 1;
`;

const FloatingChatFAB = styled(motion.button)`
  position: fixed;
  right: 1.5rem;
  bottom: 1.5rem;
  z-index: 180;
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.82rem 1.25rem;
  border-radius: 999px;
  border: 1px solid rgba(0, 171, 250, 0.48);
  background: rgba(11, 16, 38, 0.9);
  backdrop-filter: blur(16px);
  color: #ffffff;
  font-family: var(--font-display);
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.5), 0 0 24px rgba(145, 94, 255, 0.3);

  &:hover {
    border-color: rgba(145, 94, 255, 0.7);
    background: linear-gradient(120deg, rgba(145, 94, 255, 0.5), rgba(0, 171, 250, 0.4));
  }

  .pulse {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #2dd4bf;
  }

  @media (max-width: 520px) {
    right: 1rem;
    bottom: 1rem;
    padding: 0.72rem 1rem;
    font-size: 0.84rem;
  }
`;

function App() {
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const resumeRef = useRef(null);
  const contactRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [resumeTab, setResumeTab] = useState('experience');
  const [chatOpen, setChatOpen] = useState(false);
  const [chatPersona, setChatPersona] = useState('robo');
  const [showFAB, setShowFAB] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const backgroundColor = '#050816';

  const starParams = useMemo(() => ({
    radius: 100,
    depth: 50,
    count: 4200,
    factor: 3.8,
    saturation: 0.6,
    fade: true,
    speed: 0.7,
  }), []);

  useEffect(() => {
    document.body.style.backgroundColor = backgroundColor;
    const loadTimer = setTimeout(() => setIsLoaded(true), 250);
    const loaderTimer = setTimeout(() => setShowLoader(false), 1850);

    const onScroll = () => setShowFAB(window.scrollY > 460);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      clearTimeout(loadTimer);
      clearTimeout(loaderTimer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [backgroundColor]);

  useEffect(() => {
    const sections = [
      { id: 'home', el: homeRef.current },
      { id: 'about', el: aboutRef.current },
      { id: 'resume', el: resumeRef.current },
      { id: 'contact', el: contactRef.current },
    ].filter((s) => s.el);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const found = sections.find((s) => s.el === visible[0].target);
          if (found) setActiveSection(found.id);
        }
      },
      { threshold: [0.2, 0.45, 0.7], rootMargin: '-80px 0px -20% 0px' }
    );

    sections.forEach((s) => observer.observe(s.el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((ref) => {
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const openChat = useCallback((persona = 'robo') => {
    setChatPersona(persona);
    setChatOpen(true);
  }, []);

  const handleChatNavigate = useCallback((target) => {
    if (target === 'contact') {
      scrollToSection(contactRef);
    } else if (['experience', 'projects', 'education', 'skills'].includes(target)) {
      setResumeTab(target);
      scrollToSection(resumeRef);
    }
  }, [scrollToSection]);

  return (
    <div className="app">
      {showLoader && <LoadingScreen backgroundColor={backgroundColor} />}

      <ScrollProgressBar style={{ scaleX }} />

      <div className="canvas-container">
        <Canvas
          camera={{ position: [0, 0, 10], fov: 28 }}
          style={{
            position: 'fixed',
            inset: 0,
            opacity: isLoaded ? 1 : 0,
            transition: 'opacity 1.2s ease-in-out',
            background: backgroundColor,
          }}
          dpr={[1, 1.8]}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: 'high-performance',
          }}
          frameloop="always"
        >
          <ambientLight intensity={0.45} />
          <pointLight position={[6, 6, 6]} intensity={0.5} color="#915eff" />
          <pointLight position={[-6, -4, 6]} intensity={0.45} color="#00abfa" />

          <Suspense fallback={null}>
            <Stars
              radius={starParams.radius}
              depth={starParams.depth}
              count={starParams.count}
              factor={starParams.factor}
              saturation={starParams.saturation}
              fade={starParams.fade}
              speed={starParams.speed}
            />
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              enableRotate={false}
              autoRotate
              autoRotateSpeed={0.22}
            />
          </Suspense>
        </Canvas>
      </div>

      <div className="ambient-layer" />
      <div className="grid-overlay" />

      <Header
        activeSection={activeSection}
        onHomeClick={() => scrollToSection(homeRef)}
        onAboutClick={() => scrollToSection(aboutRef)}
        onResumeClick={() => scrollToSection(resumeRef)}
        onContactClick={() => scrollToSection(contactRef)}
      />

      <MainContent>
        <div ref={homeRef}>
          <Home
            onProjectsClick={() => {
              setResumeTab('projects');
              scrollToSection(resumeRef);
            }}
            onContactClick={() => scrollToSection(contactRef)}
            onOpenChat={() => openChat('robo')}
          />
        </div>

        <OrgMarquee />

        <div ref={aboutRef}>
          <About onOpenChat={openChat} />
        </div>

        <div ref={resumeRef}>
          <Resume activeTab={resumeTab} onTabChange={setResumeTab} />
        </div>

        <div ref={contactRef}>
          <Contact onOpenChat={openChat} />
        </div>
      </MainContent>

      <Footer
        onHomeClick={() => scrollToSection(homeRef)}
        onAboutClick={() => scrollToSection(aboutRef)}
        onResumeClick={() => scrollToSection(resumeRef)}
        onContactClick={() => scrollToSection(contactRef)}
      />

      <AnimatePresence>
        {showFAB && !chatOpen && (
          <FloatingChatFAB
            onClick={() => openChat(activeSection === 'contact' ? 'beary' : 'robo')}
            initial={{ opacity: 0, y: 18, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Ask Youssef's AI assistant"
          >
            <span className="pulse" />
            <span>{activeSection === 'contact' ? '🐻 Ask Beary' : '🤖 Ask AI'}</span>
          </FloatingChatFAB>
        )}
      </AnimatePresence>

      <RobotChatbot
        isOpen={chatOpen}
        persona={chatPersona}
        onClose={() => setChatOpen(false)}
        onNavigate={handleChatNavigate}
      />
    </div>
  );
}

export default App;
