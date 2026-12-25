import React, { useRef, Suspense, useEffect, useState, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { motion, useScroll, useSpring } from 'framer-motion';
import styled from 'styled-components';

import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';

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

function App() {
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const resumeRef = useRef(null);
  const contactRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [resumeTab, setResumeTab] = useState('experience');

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

    return () => {
      clearTimeout(loadTimer);
      clearTimeout(loaderTimer);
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

  const scrollToSection = (ref) => {
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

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
          />
        </div>

        <div ref={aboutRef}>
          <About
            onNavigate={(target) => {
              if (target === 'contact') {
                scrollToSection(contactRef);
              } else if (['experience', 'projects', 'education', 'skills'].includes(target)) {
                setResumeTab(target);
                scrollToSection(resumeRef);
              }
            }}
          />
        </div>

        <div ref={resumeRef}>
          <Resume activeTab={resumeTab} onTabChange={setResumeTab} />
        </div>

        <div ref={contactRef}>
          <Contact />
        </div>
      </MainContent>

      <Footer
        onHomeClick={() => scrollToSection(homeRef)}
        onAboutClick={() => scrollToSection(aboutRef)}
        onResumeClick={() => scrollToSection(resumeRef)}
        onContactClick={() => scrollToSection(contactRef)}
      />
    </div>
  );
}

export default App;
