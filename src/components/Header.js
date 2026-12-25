import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const HeaderOuter = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 150;
  padding: ${(props) => (props.$scrolled ? '0.65rem 1.25rem' : '1.1rem 1.5rem')};
  display: flex;
  justify-content: center;
  pointer-events: none;
  transition: padding 0.3s ease;
`;

const HeaderBar = styled(motion.nav)`
  pointer-events: auto;
  width: 100%;
  max-width: 1180px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${(props) => (props.$scrolled ? '0.55rem 0.9rem 0.55rem 1.15rem' : '0.75rem 1rem 0.75rem 1.25rem')};
  border-radius: 999px;
  background: ${(props) =>
    props.$scrolled ? 'rgba(9, 13, 32, 0.86)' : 'rgba(13, 19, 44, 0.52)'};
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid
    ${(props) =>
      props.$scrolled ? 'rgba(148, 163, 255, 0.22)' : 'rgba(148, 163, 255, 0.14)'};
  box-shadow: ${(props) =>
    props.$scrolled ? '0 16px 40px rgba(0, 0, 0, 0.48)' : '0 8px 28px rgba(0, 0, 0, 0.2)'};
  transition: background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease, padding 0.3s ease;

  @media (max-width: 768px) {
    border-radius: 18px;
    padding: 0.65rem 1rem;
  }
`;

const Logo = styled(motion.button)`
  background: none;
  border: none;
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  cursor: pointer;
  color: var(--text-primary);
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: -0.02em;
`;

const LogoMark = styled.span`
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: linear-gradient(135deg, #915eff, #00abfa);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  font-weight: 700;
  color: #ffffff;
  box-shadow: 0 4px 16px rgba(145, 94, 255, 0.4);
`;

const LogoText = styled.span`
  span {
    background: linear-gradient(90deg, #915eff, #00abfa);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.25rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(148, 163, 255, 0.08);

  @media (max-width: 768px) {
    display: none;
  }
`;

const NavItem = styled.button`
  position: relative;
  background: none;
  border: none;
  padding: 0.5rem 1.05rem;
  font-family: var(--font-body);
  font-size: 0.9rem;
  font-weight: 500;
  color: ${(props) => (props.$active ? '#ffffff' : 'var(--text-secondary)')};
  cursor: pointer;
  border-radius: 999px;
  transition: color 0.2s ease;
  z-index: 1;

  &:hover {
    color: #ffffff;
  }
`;

const ActivePill = styled(motion.span)`
  position: absolute;
  inset: 0;
  border-radius: 999px;
  background: linear-gradient(120deg, rgba(145, 94, 255, 0.35), rgba(0, 171, 250, 0.28));
  border: 1px solid rgba(145, 94, 255, 0.42);
  z-index: -1;
`;

const HeaderCTA = styled(motion.button)`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.55rem 1.15rem;
  border-radius: 999px;
  border: none;
  background: linear-gradient(120deg, #915eff, #00abfa);
  color: #ffffff;
  font-family: var(--font-body);
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 6px 20px rgba(145, 94, 255, 0.35);

  @media (max-width: 768px) {
    display: none;
  }
`;

const MobileNavToggle = styled.button`
  display: none;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(148, 163, 255, 0.18);
  border-radius: 10px;
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
  color: #fff;
  cursor: pointer;

  @media (max-width: 768px) {
    display: inline-flex;
  }
`;

const MobileMenu = styled(motion.div)`
  position: fixed;
  top: 5.2rem;
  left: 1.25rem;
  right: 1.25rem;
  z-index: 149;
  background: rgba(9, 13, 32, 0.96);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(148, 163, 255, 0.2);
  border-radius: 20px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  box-shadow: 0 24px 50px rgba(0, 0, 0, 0.55);

  @media (min-width: 769px) {
    display: none;
  }
`;

const MobileItem = styled.button`
  width: 100%;
  text-align: left;
  background: ${(props) =>
    props.$active
      ? 'linear-gradient(120deg, rgba(145, 94, 255, 0.26), rgba(0, 171, 250, 0.18))'
      : 'transparent'};
  border: 1px solid
    ${(props) => (props.$active ? 'rgba(145, 94, 255, 0.35)' : 'transparent')};
  border-radius: 12px;
  padding: 0.85rem 1rem;
  color: ${(props) => (props.$active ? '#ffffff' : 'var(--text-secondary)')};
  font-family: var(--font-body);
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
`;

const Header = ({
  activeSection = 'home',
  onHomeClick,
  onAboutClick,
  onResumeClick,
  onContactClick,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const items = [
    { id: 'home', label: 'Home', onClick: onHomeClick },
    { id: 'about', label: 'About', onClick: onAboutClick },
    { id: 'resume', label: 'Resume', onClick: onResumeClick },
    { id: 'contact', label: 'Connect', onClick: onContactClick },
  ];

  return (
    <>
      <HeaderOuter $scrolled={isScrolled}>
        <HeaderBar
          $scrolled={isScrolled}
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 120, damping: 18 }}
        >
          <Logo
            onClick={onHomeClick}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            aria-label="Go to top"
          >
            <LogoMark>YS</LogoMark>
            <LogoText>
              Youssef<span>.</span>
            </LogoText>
          </Logo>

          <NavLinks>
            {items.map((item) => (
              <NavItem
                key={item.id}
                $active={activeSection === item.id}
                onClick={item.onClick}
              >
                {activeSection === item.id && (
                  <ActivePill
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
              </NavItem>
            ))}
          </NavLinks>

          <HeaderCTA
            onClick={onContactClick}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Let's Talk <span>→</span>
          </HeaderCTA>

          <MobileNavToggle
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              {mobileMenuOpen ? (
                <path
                  d="M18 6L6 18M6 6L18 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : (
                <path
                  d="M4 7H20M4 12H20M4 17H20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </svg>
          </MobileNavToggle>
        </HeaderBar>
      </HeaderOuter>

      <AnimatePresence>
        {mobileMenuOpen && (
          <MobileMenu
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.97 }}
            transition={{ duration: 0.22 }}
          >
            {items.map((item) => (
              <MobileItem
                key={item.id}
                $active={activeSection === item.id}
                onClick={() => {
                  item.onClick();
                  setMobileMenuOpen(false);
                }}
              >
                {item.label}
              </MobileItem>
            ))}
          </MobileMenu>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
