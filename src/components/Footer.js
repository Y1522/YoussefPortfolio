import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const FooterWrapper = styled.footer`
  position: relative;
  z-index: 2;
  border-top: 1px solid var(--border-subtle);
  background: rgba(5, 8, 22, 0.72);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  padding: 2.5rem 2rem;
`;

const FooterInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 768px) {
    flex-direction: row;
  }
`;

const BrandBlock = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;

  @media (min-width: 768px) {
    align-items: flex-start;
  }
`;

const Brand = styled.div`
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  gap: 0.6rem;
`;

const Badge = styled.span`
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: var(--gradient-brand);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: 700;
  color: #fff;
`;

const Copy = styled.p`
  font-size: 0.85rem;
  color: var(--text-muted);
`;

const NavRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.5rem;
`;

const FooterLink = styled.button`
  background: none;
  border: none;
  color: var(--text-secondary);
  font-family: var(--font-body);
  font-size: 0.9rem;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: var(--accent-cyan);
  }
`;

const BackToTop = styled(motion.button)`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.55rem 1.05rem;
  border-radius: 999px;
  border: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-primary);
  font-family: var(--font-mono);
  font-size: 0.8rem;
  cursor: pointer;
  transition: border-color 0.25s ease, background 0.25s ease;

  &:hover {
    border-color: var(--accent-violet);
    background: rgba(145, 94, 255, 0.14);
  }
`;

const Footer = ({ onHomeClick, onAboutClick, onResumeClick, onContactClick }) => {
  const year = new Date().getFullYear();

  return (
    <FooterWrapper>
      <FooterInner>
        <BrandBlock>
          <Brand>
            <Badge>YS</Badge>
            <span>Youssef Sayed</span>
          </Brand>
          <Copy>© {year} Youssef Sayed · Crafted with React, Three.js & Framer Motion</Copy>
        </BrandBlock>

        <NavRow>
          <FooterLink onClick={onHomeClick}>Home</FooterLink>
          <FooterLink onClick={onAboutClick}>About</FooterLink>
          <FooterLink onClick={onResumeClick}>Resume</FooterLink>
          <FooterLink onClick={onContactClick}>Connect</FooterLink>
        </NavRow>

        <BackToTop
          onClick={onHomeClick}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
          aria-label="Back to top"
        >
          <span>↑</span> Top
        </BackToTop>
      </FooterInner>
    </FooterWrapper>
  );
};

export default Footer;
