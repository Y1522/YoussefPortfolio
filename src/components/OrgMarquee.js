import React from 'react';
import styled, { keyframes } from 'styled-components';

const scrollX = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

const StripSection = styled.div`
  position: relative;
  width: 100%;
  padding: 1.5rem 0 2.5rem;
  overflow: hidden;
  z-index: 2;
`;

const Label = styled.p`
  text-align: center;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 1rem;
`;

const TrackMask = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
`;

const Track = styled.div`
  display: flex;
  width: max-content;
  gap: 1rem;
  animation: ${scrollX} 34s linear infinite;

  &:hover {
    animation-play-state: paused;
  }
`;

const OrgChip = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.58rem 1.1rem;
  border-radius: 999px;
  background: rgba(13, 19, 44, 0.62);
  border: 1px solid rgba(148, 163, 255, 0.16);
  backdrop-filter: blur(12px);
  color: #dce2fb;
  font-family: var(--font-display);
  font-size: 0.88rem;
  font-weight: 500;
  white-space: nowrap;
  transition: border-color 0.2s ease, color 0.2s ease;

  &:hover {
    border-color: rgba(0, 171, 250, 0.45);
    color: #ffffff;
  }

  span.dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: linear-gradient(135deg, #915eff, #00abfa);
  }
`;

const ORGS = [
  'Bibliotheca Alexandrina',
  'BA Planetarium Science Center',
  'BA ICT Section',
  'Alexandria University',
  'NTI · National Telecommunication Institute',
  'Icom Group',
  'Innov Academy',
  'Techne Summit Alexandria',
  'OREC 2026 (Head Judge)',
  'RoboCup',
  'MRC',
  'Guins Cup',
  'FLL Challenge',
  'Robofest',
];

const OrgMarquee = () => (
  <StripSection aria-label="Organizations and competitions">
    <Label>Experience, Internships &amp; Judging Across</Label>
    <TrackMask>
      <Track>
        {[...ORGS, ...ORGS].map((org, idx) => (
          <OrgChip key={`${org}-${idx}`}>
            <span className="dot" />
            {org}
          </OrgChip>
        ))}
      </Track>
    </TrackMask>
  </StripSection>
);

export default OrgMarquee;
