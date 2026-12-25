import React, { useState, useEffect, useMemo } from 'react';
import styled, { keyframes } from 'styled-components';

const fadeOut = keyframes`
  from { opacity: 1; }
  to { opacity: 0; visibility: hidden; pointer-events: none; }
`;

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const pulseRing = keyframes`
  0%, 100% { transform: scale(0.95); opacity: 0.45; }
  50% { transform: scale(1.08); opacity: 0.9; }
`;

const twinkle = keyframes`
  0%, 100% { opacity: 0.25; transform: scale(0.8); }
  50% { opacity: 0.95; transform: scale(1.2); }
`;

const LoadingContainer = styled.div`
  position: fixed;
  inset: 0;
  background: ${(props) => props.$bg || '#050816'};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  animation: ${fadeOut} 0.55s ease-in-out forwards;
  animation-delay: 1.25s;
  overflow: hidden;
`;

const StarField = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
`;

const Star = styled.span`
  position: absolute;
  background: #ffffff;
  border-radius: 50%;
  width: ${(props) => props.$size}px;
  height: ${(props) => props.$size}px;
  top: ${(props) => props.$top}%;
  left: ${(props) => props.$left}%;
  opacity: ${(props) => props.$opacity};
  animation: ${twinkle} ${(props) => props.$duration}s ease-in-out infinite;
`;

const CoreWrapper = styled.div`
  position: relative;
  width: 112px;
  height: 112px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.75rem;
`;

const OuterRing = styled.div`
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2px solid transparent;
  border-top-color: #915eff;
  border-right-color: #00abfa;
  animation: ${spin} 1.2s linear infinite;
  box-shadow: 0 0 28px rgba(145, 94, 255, 0.3);
`;

const InnerGlow = styled.div`
  position: absolute;
  inset: 14px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(145, 94, 255, 0.25), rgba(0, 171, 250, 0.08));
  border: 1px solid rgba(148, 163, 255, 0.22);
  animation: ${pulseRing} 1.8s ease-in-out infinite;
`;

const Monogram = styled.span`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 2rem;
  font-weight: 700;
  background: linear-gradient(120deg, #915eff, #00abfa);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  z-index: 1;
`;

const BrandTitle = styled.h1`
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(1.8rem, 4vw, 2.4rem);
  font-weight: 700;
  color: #f4f6ff;
  margin-bottom: 0.4rem;
  z-index: 1;

  span {
    background: linear-gradient(120deg, #915eff, #00abfa);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const PhaseLabel = styled.p`
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85rem;
  color: #a8b2d1;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 1.5rem;
  z-index: 1;
`;

const ProgressTrack = styled.div`
  width: 240px;
  height: 4px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 999px;
  overflow: hidden;
  z-index: 1;
`;

const ProgressFill = styled.div`
  height: 100%;
  width: ${(props) => props.$progress}%;
  background: linear-gradient(90deg, #915eff, #5b8cff, #00abfa);
  border-radius: 999px;
  transition: width 0.12s linear;
  box-shadow: 0 0 14px rgba(0, 171, 250, 0.65);
`;

const LoadingScreen = ({ backgroundColor = '#050816' }) => {
  const [progress, setProgress] = useState(0);

  const stars = useMemo(() => (
    Array.from({ length: 48 }, (_, i) => ({
      id: i,
      size: Math.random() * 2.2 + 1,
      top: Math.random() * 100,
      left: Math.random() * 100,
      opacity: Math.random() * 0.6 + 0.25,
      duration: Math.random() * 3 + 2,
    }))
  ), []);

  useEffect(() => {
    const start = Date.now();
    const total = 1100;
    const timer = setInterval(() => {
      const pct = Math.min(100, Math.round(((Date.now() - start) / total) * 100));
      setProgress(pct);
      if (pct >= 100) clearInterval(timer);
    }, 24);
    return () => clearInterval(timer);
  }, []);

  const phase =
    progress < 35 ? 'Initializing Workspace' :
    progress < 70 ? 'Loading 3D Environment' :
    progress < 95 ? 'Polishing Interface' :
    'Ready';

  return (
    <LoadingContainer $bg={backgroundColor} aria-label="Loading portfolio">
      <StarField>
        {stars.map((s) => (
          <Star
            key={s.id}
            $size={s.size}
            $top={s.top}
            $left={s.left}
            $opacity={s.opacity}
            $duration={s.duration}
          />
        ))}
      </StarField>
      <CoreWrapper>
        <OuterRing />
        <InnerGlow />
        <Monogram>YS</Monogram>
      </CoreWrapper>
      <BrandTitle>
        <span>Youssef</span> Sayed
      </BrandTitle>
      <PhaseLabel>{phase} · {progress}%</PhaseLabel>
      <ProgressTrack>
        <ProgressFill $progress={progress} />
      </ProgressTrack>
    </LoadingContainer>
  );
};

export default LoadingScreen;
