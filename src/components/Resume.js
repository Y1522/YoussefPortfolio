import React, { useState, useEffect, useMemo } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const pulseLive = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(1.3); }
`;

const ResumeSection = styled.section`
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
  margin-bottom: 2.75rem;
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

const TabsWrapper = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 3rem;
`;

const Tabs = styled.div`
  display: inline-flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.35rem;
  padding: 0.4rem;
  border-radius: 16px;
  background: rgba(13, 19, 44, 0.74);
  border: 1px solid var(--border-subtle);
  backdrop-filter: blur(16px);
`;

const Tab = styled.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: none;
  border: none;
  padding: 0.65rem 1.2rem;
  border-radius: 12px;
  font-family: var(--font-body);
  font-size: 0.95rem;
  font-weight: 600;
  color: ${(props) => (props.$active ? '#ffffff' : 'var(--text-secondary)')};
  cursor: pointer;
  z-index: 1;
  transition: color 0.2s ease;

  &:hover {
    color: #ffffff;
  }
`;

const TabIndicator = styled(motion.span)`
  position: absolute;
  inset: 0;
  border-radius: 12px;
  background: linear-gradient(120deg, rgba(145, 94, 255, 0.44), rgba(0, 171, 250, 0.34));
  border: 1px solid rgba(145, 94, 255, 0.5);
  z-index: -1;
`;

const TabCount = styled.span`
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 0.12rem 0.45rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: ${(props) => (props.$active ? '#e8ecff' : 'var(--text-muted)')};
`;

const SubSectionBlock = styled.div`
  margin-bottom: 3.5rem;

  &:last-child {
    margin-bottom: 0;
  }
`;

const SubSectionHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  max-width: 920px;
  margin: 0 auto 1.6rem;
  padding-bottom: 0.85rem;
  border-bottom: 1px solid rgba(148, 163, 255, 0.16);
`;

const SubSectionTitle = styled.h3`
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--text-primary);
`;

const SubSectionBadge = styled.span`
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 0.24rem 0.7rem;
  border-radius: 999px;
  background: ${(props) =>
    props.$variant === 'pro'
      ? 'rgba(45, 212, 191, 0.12)'
      : 'rgba(145, 94, 255, 0.14)'};
  border: 1px solid
    ${(props) =>
      props.$variant === 'pro'
        ? 'rgba(45, 212, 191, 0.35)'
        : 'rgba(145, 94, 255, 0.35)'};
  color: ${(props) => (props.$variant === 'pro' ? '#7af0df' : '#d6c8ff')};
`;

const TimelineContainer = styled.div`
  position: relative;
  max-width: 920px;
  margin: 0 auto;
  padding: 0.5rem 0;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: calc(50% - 1px);
    width: 2px;
    height: 100%;
    background: linear-gradient(
      to bottom,
      rgba(145, 94, 255, 0),
      rgba(145, 94, 255, 0.8) 12%,
      rgba(0, 171, 250, 0.8) 88%,
      rgba(0, 171, 250, 0)
    );

    @media (max-width: 768px) {
      left: 16px;
    }
  }
`;

const TimelineItem = styled(motion.div)`
  position: relative;
  display: flex;
  justify-content: ${(props) => (props.$alignRight ? 'flex-end' : 'flex-start')};
  margin-bottom: 2rem;

  &:last-child {
    margin-bottom: 0;
  }

  @media (max-width: 768px) {
    justify-content: flex-start;
    padding-left: 44px;
  }
`;

const TimelineDot = styled.span`
  position: absolute;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: ${(props) =>
    props.$active
      ? '#2dd4bf'
      : 'linear-gradient(135deg, #915eff, #00abfa)'};
  border: 3px solid var(--bg-deep);
  left: calc(50% - 8px);
  top: 26px;
  box-shadow: ${(props) =>
    props.$active
      ? '0 0 0 4px rgba(45, 212, 191, 0.22), 0 0 18px rgba(45, 212, 191, 0.7)'
      : '0 0 0 4px rgba(145, 94, 255, 0.2), 0 0 18px rgba(0, 171, 250, 0.55)'};
  z-index: 2;

  @media (max-width: 768px) {
    left: 8px;
  }
`;

const TimelineCard = styled(motion.div)`
  width: calc(50% - 2.2rem);
  padding: 1.55rem 1.7rem;
  background: var(--surface-glass);
  backdrop-filter: blur(16px);
  border: 1px solid
    ${(props) =>
      props.$highlight ? 'rgba(45, 212, 191, 0.32)' : 'var(--border-subtle)'};
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-glass);
  transition: border-color 0.25s ease, transform 0.25s ease;

  &:hover {
    border-color: rgba(145, 94, 255, 0.55);
    transform: translateY(-4px);
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const CardMetaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 0.8rem;
`;

const TimelineDate = styled.span`
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 500;
  color: var(--accent-cyan);
  background: rgba(0, 171, 250, 0.12);
  border: 1px solid rgba(0, 171, 250, 0.26);
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
`;

const TypeBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.32rem;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  padding: 0.2rem 0.62rem;
  border-radius: 999px;
  background: ${(props) =>
    props.$tone === 'active'
      ? 'rgba(45, 212, 191, 0.14)'
      : props.$tone === 'gold'
      ? 'rgba(250, 204, 21, 0.14)'
      : 'rgba(148, 163, 255, 0.12)'};
  border: 1px solid
    ${(props) =>
      props.$tone === 'active'
        ? 'rgba(45, 212, 191, 0.42)'
        : props.$tone === 'gold'
        ? 'rgba(250, 204, 21, 0.4)'
        : 'rgba(148, 163, 255, 0.24)'};
  color: ${(props) =>
    props.$tone === 'active'
      ? '#7af0df'
      : props.$tone === 'gold'
      ? '#fde047'
      : '#c4cef0'};

  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #2dd4bf;
    animation: ${pulseLive} 2s ease-in-out infinite;
  }
`;

const TimelineTitle = styled.h4`
  font-size: 1.22rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
`;

const TimelineSubtitle = styled.p`
  font-size: 0.92rem;
  font-weight: 500;
  color: #b794ff;
  margin-bottom: 0.85rem;
`;

const TimelineBullets = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 0;
  margin: 0;

  li {
    position: relative;
    padding-left: 1rem;
    font-size: 0.9rem;
    color: var(--text-secondary);
    line-height: 1.58;

    &::before {
      content: '▸';
      position: absolute;
      left: 0;
      color: var(--accent-cyan);
      font-size: 0.8rem;
      top: 0.05rem;
    }
  }
`;

const TagList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.95rem;
`;

const MiniTag = styled.span`
  font-family: var(--font-mono);
  font-size: 0.7rem;
  padding: 0.2rem 0.55rem;
  border-radius: 6px;
  background: rgba(145, 94, 255, 0.12);
  border: 1px solid rgba(145, 94, 255, 0.24);
  color: #d6c8ff;
`;

const ProjectsToolbar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
  align-items: center;
`;

const SearchRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  max-width: 720px;
`;

const SearchInput = styled.input`
  flex: 1;
  min-width: 220px;
  padding: 0.7rem 1rem;
  border-radius: 12px;
  border: 1px solid rgba(148, 163, 255, 0.22);
  background: rgba(13, 19, 44, 0.7);
  backdrop-filter: blur(12px);
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: 0.92rem;

  &:focus {
    outline: none;
    border-color: var(--accent-cyan);
    box-shadow: 0 0 0 3px rgba(0, 171, 250, 0.14);
  }

  &::placeholder {
    color: var(--text-muted);
  }
`;

const SyncPill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.42rem;
  padding: 0.45rem 0.85rem;
  border-radius: 999px;
  background: rgba(45, 212, 191, 0.1);
  border: 1px solid rgba(45, 212, 191, 0.3);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: #7af0df;
  white-space: nowrap;
`;

const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.55rem;
`;

const FilterPill = styled.button`
  padding: 0.46rem 0.95rem;
  border-radius: 999px;
  border: 1px solid
    ${(props) =>
      props.$active ? 'rgba(0, 171, 250, 0.55)' : 'var(--border-subtle)'};
  background: ${(props) =>
    props.$active ? 'rgba(0, 171, 250, 0.18)' : 'rgba(13, 19, 44, 0.55)'};
  color: ${(props) => (props.$active ? '#ffffff' : 'var(--text-secondary)')};
  font-family: var(--font-mono);
  font-size: 0.78rem;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    color: #ffffff;
    border-color: rgba(0, 171, 250, 0.45);
  }
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
  gap: 1.4rem;
`;

const ProjectCard = styled(motion.article)`
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--surface-glass);
  backdrop-filter: blur(16px);
  border: 1px solid
    ${(props) =>
      props.$featured ? 'rgba(145, 94, 255, 0.34)' : 'var(--border-subtle)'};
  border-radius: var(--radius-md);
  padding: 1.55rem;
  overflow: hidden;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: ${(props) => props.$accent || 'var(--gradient-brand)'};
    opacity: 0.9;
  }

  &:hover {
    border-color: rgba(0, 171, 250, 0.55);
    box-shadow: 0 22px 48px rgba(0, 0, 0, 0.45);
  }
`;

const ProjectMetaRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 0.85rem;
`;

const CategoryBadge = styled.span`
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 0.22rem 0.62rem;
  border-radius: 999px;
  background: rgba(145, 94, 255, 0.14);
  border: 1px solid rgba(145, 94, 255, 0.32);
  color: #d6c8ff;
`;

const StatusTags = styled.div`
  display: inline-flex;
  gap: 0.35rem;
  align-items: center;
`;

const FeaturedBadge = styled.span`
  font-family: var(--font-mono);
  font-size: 0.66rem;
  padding: 0.18rem 0.5rem;
  border-radius: 999px;
  background: rgba(250, 204, 21, 0.14);
  border: 1px solid rgba(250, 204, 21, 0.38);
  color: #fde047;
`;

const ForkBadge = styled.span`
  font-family: var(--font-mono);
  font-size: 0.66rem;
  padding: 0.18rem 0.5rem;
  border-radius: 999px;
  background: rgba(148, 163, 255, 0.12);
  border: 1px solid rgba(148, 163, 255, 0.28);
  color: #c4cef0;
`;

const ProjectTitle = styled.h3`
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.55rem;
  word-break: break-word;
`;

const ProjectDesc = styled.p`
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.62;
  margin-bottom: 1.1rem;
  flex-grow: 1;
`;

const TechRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 1.2rem;
`;

const TechTag = styled.span`
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--accent-cyan);
  background: rgba(0, 171, 250, 0.09);
  border: 1px solid rgba(0, 171, 250, 0.22);
  padding: 0.2rem 0.55rem;
  border-radius: 8px;
`;

const ProjectActions = styled.div`
  display: flex;
  gap: 0.55rem;
`;

const ProjectLink = styled.a`
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.38rem;
  padding: 0.66rem 0.85rem;
  border-radius: 10px;
  background: ${(props) =>
    props.$primary
      ? 'linear-gradient(120deg, rgba(145, 94, 255, 0.45), rgba(0, 171, 250, 0.38))'
      : 'rgba(255, 255, 255, 0.04)'};
  border: 1px solid
    ${(props) =>
      props.$primary ? 'rgba(0, 171, 250, 0.45)' : 'var(--border-subtle)'};
  color: var(--text-primary);
  font-size: 0.84rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s ease;

  &:hover {
    background: linear-gradient(120deg, rgba(145, 94, 255, 0.62), rgba(0, 171, 250, 0.52));
    border-color: rgba(0, 171, 250, 0.65);
    color: #ffffff;
  }
`;

const SkillMatrixGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.4rem;
`;

const SkillDomainCard = styled(motion.div)`
  background: var(--surface-glass);
  backdrop-filter: blur(16px);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 1.65rem;
  position: relative;
  overflow: hidden;
  transition: border-color 0.25s ease, transform 0.25s ease;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: ${(props) => props.$accent || 'var(--gradient-brand)'};
  }

  &:hover {
    border-color: rgba(0, 171, 250, 0.45);
    transform: translateY(-4px);
  }
`;

const DomainHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
`;

const DomainIcon = styled.span`
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: rgba(145, 94, 255, 0.14);
  border: 1px solid rgba(148, 163, 255, 0.24);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
`;

const DomainTitle = styled.h3`
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--text-primary);
`;

const DomainDesc = styled.p`
  font-size: 0.86rem;
  color: var(--text-muted);
  margin-bottom: 1.15rem;
  line-height: 1.5;
`;

const SkillChipGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const SkillChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.42rem;
  padding: 0.4rem 0.75rem;
  border-radius: 10px;
  background: rgba(5, 8, 22, 0.55);
  border: 1px solid
    ${(props) =>
      props.$tier === 'core'
        ? 'rgba(45, 212, 191, 0.4)'
        : props.$tier === 'proficient'
        ? 'rgba(0, 171, 250, 0.34)'
        : 'rgba(148, 163, 255, 0.22)'};
  color: var(--text-primary);
  font-size: 0.84rem;
  font-weight: 500;

  em {
    font-style: normal;
    font-family: var(--font-mono);
    font-size: 0.64rem;
    text-transform: uppercase;
    color: ${(props) =>
      props.$tier === 'core'
        ? '#7af0df'
        : props.$tier === 'proficient'
        ? '#7fd8ff'
        : '#b4c0e6'};
  }
`;

const SkillLegend = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.25rem;
  margin-top: 1.75rem;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--text-muted);

  span {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
  }
`;

const PROFESSIONAL_EXPERIENCE = [
  {
    date: '2026 – Present',
    badge: 'Full-Time · Current',
    badgeTone: 'active',
    active: true,
    title: 'Events Specialist',
    company: 'Events and Outreach Unit · Bibliotheca Alexandrina (BA PSC)',
    bullets: [
      'Full-time role leading end-to-end planning, logistics, and execution of large-scale educational and scientific events.',
      'Designed, built, and manage the online organizing and registration system to streamline workflows across teams and participants.',
      'Coordinate speakers, technical crews, volunteers, and outreach initiatives to deliver smooth, high-impact visitor experiences.',
    ],
    tags: ['Full-Time', 'Event Operations', 'Systems Management', 'Leadership'],
  },
  {
    date: '2026 – Present',
    badge: 'Part-Time · Current',
    badgeTone: 'active',
    active: true,
    title: 'IT & AV Organizer',
    company: 'Icom Group',
    bullets: [
      'Part-time role within the IT and Audio-Visual engineering teams delivering live technical setups for real-world conferences and events.',
      'Handle networking infrastructure, audio/visual routing, presentation systems, and on-site equipment deployment.',
      'Provide fast real-time troubleshooting under live event pressure to guarantee zero-downtime technical operations.',
    ],
    tags: ['Part-Time', 'IT Infrastructure', 'AV Systems', 'Live Troubleshooting'],
  },
  {
    date: '2026 · 2 Months',
    badge: 'Part-Time · Completed',
    badgeTone: 'neutral',
    active: false,
    title: 'Robotics Instructor',
    company: 'Innov Academy',
    bullets: [
      'Completed a 2-month part-time teaching role delivering interactive, hands-on STEM sessions for children and teenagers.',
      'Taught robotics fundamentals, artificial intelligence concepts, coding, and IoT through project-based learning.',
      'Guided students through building, programming, and debugging real circuits and robot prototypes.',
    ],
    tags: ['Part-Time', 'Robotics', 'AI & Coding', 'IoT Education'],
  },
];

const VOLUNTEERING_EXPERIENCE = [
  {
    date: '2025 – 2026',
    badge: 'Head Judge · OREC 2026',
    badgeTone: 'gold',
    active: false,
    title: 'Head Judge & Judge',
    company: 'Robotics Competitions (OREC · MRC · Guins Cup · RoboCup)',
    bullets: [
      'Served as Head Judge for the OREC 2026 Football category — overseeing fair scoring, rule enforcement, match coordination, and judge alignment.',
      'Judged competitive robotics teams across MRC, OREC, Guins Cup, and RoboCup tournaments.',
      'Delivered constructive technical feedback and mentoring to help student teams refine engineering, code, and strategy.',
    ],
    tags: ['Head Judge', 'OREC 2026 Football', 'RoboCup', 'MRC', 'Guins Cup'],
  },
  {
    date: '2025',
    badge: 'Volunteer',
    badgeTone: 'neutral',
    active: false,
    title: 'IT Volunteer',
    company: 'Techne Summit Alexandria',
    bullets: [
      'Contributed to setup and maintenance of event network infrastructure and stage AV/presentation systems.',
      'Delivered real-time hardware, network, and AV troubleshooting supporting speakers, attendees, and organizers.',
    ],
    tags: ['Networking', 'AV Support', 'Large-Scale Tech Event'],
  },
  {
    date: '2023 – 2026',
    badge: 'Volunteer · Ended 2026',
    badgeTone: 'neutral',
    active: false,
    title: 'Volunteer — Planetarium Science Center',
    company: 'Bibliotheca Alexandrina',
    bullets: [
      'Created and delivered engaging science workshops and interactive demonstrations for participants aged 6–18.',
      'Mentored student teams in competitive robotics tracks including FLL Challenge and Robofest.',
      'Supported planning and execution of major educational and scientific festivals and public programs.',
    ],
    tags: ['FLL Challenge', 'Robofest', 'STEM Outreach'],
  },
  {
    date: '2017 – 2026',
    badge: 'Volunteer · Ended 2026',
    badgeTone: 'neutral',
    active: false,
    title: "Volunteer — Children's Library",
    company: 'Bibliotheca Alexandrina',
    bullets: [
      'Presented scientific content in fun, accessible formats for children aged 6–11 over a multi-year volunteering journey.',
      'Delivered hands-on technology workshops including Web Land, Make Your Own Game, and AI Sites for ages 9–11.',
    ],
    tags: ['Workshops', 'AI Literacy', 'Game & Web Intro'],
  },
];

const EDUCATION_DATA = [
  {
    date: '2024 – Present',
    badge: 'Undergraduate · Year 3',
    badgeTone: 'active',
    active: true,
    title: 'B.Sc. Student — Computers and Data Science',
    institution: 'Faculty of Computers and Data Science · Alexandria University',
    bullets: [
      'Building strong foundations in computer science, data structures, algorithms, databases, and statistical modeling.',
      'Hands-on coursework and projects spanning machine learning, data mining, Python analytics, and modern web technologies.',
    ],
    tags: ['Data Science', 'Algorithms & DSA', 'Machine Learning', 'Web Technologies'],
  },
  {
    date: '2026',
    badge: 'Internship · Completed',
    badgeTone: 'gold',
    active: false,
    title: 'Big Data Intern',
    institution: 'NTI (National Telecommunication Institute)',
    bullets: [
      'Completed an intensive Big Data engineering track covering the Apache Hadoop ecosystem (HDFS, MapReduce, distributed storage architecture).',
      'Built scalable batch and distributed data processing workflows with Apache Spark / PySpark, transformations, and aggregations.',
      'Practiced end-to-end ETL pipeline design, data ingestion, partitioning, cleaning, and analytics on large datasets.',
    ],
    tags: ['Apache Hadoop', 'HDFS', 'Apache Spark', 'PySpark', 'ETL Pipelines'],
  },
  {
    date: '2026',
    badge: 'Internship · Completed',
    badgeTone: 'gold',
    active: false,
    title: 'Big Data Intern',
    institution: 'ICT Section · Bibliotheca Alexandrina',
    bullets: [
      'Worked on a multilingual Big Data project processing large-scale WARC (Web ARChive) files.',
      'Implemented scalable chunking, parsing, and preprocessing pipelines to handle massive multilingual web archives efficiently.',
      'Applied Apache Spark distributed processing techniques for transformation, extraction, and large-scale data analysis.',
    ],
    tags: ['WARC Files', 'Multilingual Data', 'Chunking', 'Apache Spark', 'Big Data'],
  },
];

const INITIAL_PROJECTS = [
  {
    name: 'WeatherPulse-DataScience',
    category: 'dataScience',
    categoryLabel: 'Data Science',
    accent: 'linear-gradient(90deg, #00abfa, #2dd4bf)',
    featured: true,
    fork: false,
    githubLink: 'https://github.com/Y1522/WeatherPulse-DataScience',
    liveUrl: 'https://weather-pulse-data-science.vercel.app',
    description:
      'A complete data science pipeline for weather analytics using NOAA data, including data acquisition, preprocessing, EDA, visualization, and machine learning forecasting.',
    technologies: ['Python', 'Jupyter Notebook', 'Data Science', 'Machine Learning', 'Visualization'],
  },
  {
    name: 'Science_Festivity-25',
    category: 'web',
    categoryLabel: 'Web & Interactive',
    accent: 'linear-gradient(90deg, #5b8cff, #915eff)',
    featured: true,
    fork: false,
    githubLink: 'https://github.com/Y1522/Science_Festivity-25',
    liveUrl: 'https://science-festivity-25.vercel.app',
    description:
      'An interactive educational website developed for Science Festivity 2025, showcasing the achievements of Arab scientists during the Golden Age of Islam. Features multilingual support, 3D visuals, educational games, an AI-powered chatbot assistant, and an interactive map. (Note: This website is optimized for mobile users only)',
    technologies: ['TypeScript', 'HTML', 'CSS', 'JavaScript', 'Firebase Hosting'],
  },
  {
    name: 'cardio-risk-analysis',
    category: 'dataScience',
    categoryLabel: 'Data Science',
    accent: 'linear-gradient(90deg, #00abfa, #2dd4bf)',
    featured: true,
    fork: false,
    githubLink: 'https://github.com/Y1522/cardio-risk-analysis',
    liveUrl: null,
    description:
      'Cardio Risk Analysis is a data mining and machine learning project focused on analyzing cardiovascular health data using preprocessing, feature scaling, clustering algorithms (K-Medoids), and logistic regression to discover hidden patterns and predict potential health risks.',
    technologies: ['Python', 'Jupyter Notebook', 'K-Medoids', 'Logistic Regression', 'Scikit-learn'],
  },
  {
    name: 'AI-vs-Human-Puzzle',
    category: 'machineLearning',
    categoryLabel: 'ML & AI',
    accent: 'linear-gradient(90deg, #915eff, #ec4899)',
    featured: true,
    fork: false,
    githubLink: 'https://github.com/Y1522/AI-vs-Human-Puzzle',
    liveUrl: null,
    description:
      'An interactive 8-puzzle game built with Python and Tkinter where players compete against AI algorithms like A* and BFS. Features AI auto-solving, Player vs AI race mode, customizable GUI colors, timer tracking, and animated solving.',
    technologies: ['Python', 'Tkinter', 'A*', 'BFS', 'Search Algorithms'],
  },
  {
    name: 'Flight-reservation-system-with-GUI-and-DataBase',
    category: 'systems',
    categoryLabel: 'Software & Systems',
    accent: 'linear-gradient(90deg, #f59e0b, #ef4444)',
    featured: true,
    fork: false,
    githubLink: 'https://github.com/Y1522/Flight-reservation-system-with-GUI-and-DataBase',
    liveUrl: null,
    description:
      'A fully functional Java flight reservation system featuring a desktop GUI and relational database integration for managing flights, passengers, and bookings end to end.',
    technologies: ['Java', 'GUI', 'Database', 'OOP'],
  },
  {
    name: 'YoussefPortfolio',
    category: 'web',
    categoryLabel: 'Web & Interactive',
    accent: 'linear-gradient(90deg, #5b8cff, #915eff)',
    featured: true,
    fork: false,
    githubLink: 'https://github.com/Y1522/YoussefPortfolio',
    liveUrl: 'https://youssefcv1-1.vercel.app',
    description:
      'This deep-space interactive 3D portfolio built with React, Three.js, Framer Motion, and Styled Components — featuring a 3D Beary companion, Robo, live GitHub sync, and a multilingual AI assistant (EN / Egyptian AR / DE) with web search.',
    technologies: ['React', 'Three.js', 'Framer Motion', 'Styled Components', 'JavaScript'],
  },
  {
    name: 'car-price-prediction-sas',
    category: 'dataScience',
    categoryLabel: 'Data Science',
    accent: 'linear-gradient(90deg, #00abfa, #2dd4bf)',
    featured: false,
    fork: false,
    githubLink: 'https://github.com/Y1522/car-price-prediction-sas',
    liveUrl: null,
    description:
      'End-to-end SAS data mining and machine learning project for used car price prediction and price category classification using preprocessing, feature engineering, regression, and multinomial logistic models.',
    technologies: ['SAS', 'Data Mining', 'Feature Engineering', 'Regression'],
  },
  {
    name: 'housing-price-regression',
    category: 'machineLearning',
    categoryLabel: 'ML & AI',
    accent: 'linear-gradient(90deg, #915eff, #ec4899)',
    featured: false,
    fork: false,
    githubLink: 'https://github.com/Y1522/housing-price-regression',
    liveUrl: null,
    description:
      'Machine learning regression project analyzing the California Housing dataset using exploratory data analysis, preprocessing, feature engineering, and regression modeling for house price prediction.',
    technologies: ['Python', 'Jupyter Notebook', 'Linear Regression', 'Pandas', 'Matplotlib'],
  },
  {
    name: 'Geocentric-Universe',
    category: 'web',
    categoryLabel: 'Web & Interactive',
    accent: 'linear-gradient(90deg, #5b8cff, #915eff)',
    featured: false,
    fork: false,
    githubLink: 'https://github.com/Y1522/Geocentric-Universe',
    liveUrl: 'https://geocentric-universe.vercel.app',
    description:
      'An interactive astronomical visualization of the geocentric model of the universe, paired with an engaging educational mini-game.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
  },
  {
    name: 'Fireworks',
    category: 'web',
    categoryLabel: 'Web & Interactive',
    accent: 'linear-gradient(90deg, #5b8cff, #915eff)',
    featured: false,
    fork: false,
    githubLink: 'https://github.com/Y1522/Fireworks',
    liveUrl: 'https://fireworks-delta.vercel.app',
    description:
      'Interactive fireworks display powered by HTML5 Canvas with realistic particle physics and customizable visual effects.',
    technologies: ['JavaScript', 'HTML5 Canvas', 'Physics', 'Vercel'],
  },
  {
    name: 'Pomodoro-Timer',
    category: 'web',
    categoryLabel: 'Web & Interactive',
    accent: 'linear-gradient(90deg, #5b8cff, #915eff)',
    featured: false,
    fork: false,
    githubLink: 'https://github.com/Y1522/Pomodoro-Timer',
    liveUrl: 'https://pomodoro-timer-one-snowy.vercel.app',
    description:
      'Clean focus and productivity Pomodoro timer web application designed to structure deep work and break intervals.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
  },
  {
    name: 'Shooting-stars',
    category: 'web',
    categoryLabel: 'Web & Interactive',
    accent: 'linear-gradient(90deg, #5b8cff, #915eff)',
    featured: false,
    fork: false,
    githubLink: 'https://github.com/Y1522/Shooting-stars',
    liveUrl: 'https://shooting-stars-seven.vercel.app',
    description:
      'Interactive cosmic shooting-stars visual experience built with smooth CSS and front-end animations.',
    technologies: ['CSS', 'HTML', 'Animation', 'Vercel'],
  },
  {
    name: 'Pingpong_Game',
    category: 'web',
    categoryLabel: 'Web & Interactive',
    accent: 'linear-gradient(90deg, #5b8cff, #915eff)',
    featured: false,
    fork: false,
    githubLink: 'https://github.com/Y1522/Pingpong_Game',
    liveUrl: 'https://pingpong-game-gules.vercel.app',
    description:
      'A classic Ping Pong browser game built with HTML, CSS, and JavaScript featuring smooth paddle controls against a computer opponent.',
    technologies: ['JavaScript', 'HTML', 'CSS', 'Vercel'],
  },
  {
    name: 'Y1522',
    category: 'profile',
    categoryLabel: 'Profile & Meta',
    accent: 'linear-gradient(90deg, #2dd4bf, #5b8cff)',
    featured: false,
    fork: false,
    githubLink: 'https://github.com/Y1522/Y1522',
    liveUrl: null,
    description:
      'Interactive GitHub profile README repository for Youssef Sayed (@Y1522) — showcasing Data Science, 3D Web & Robotics.',
    technologies: ['Markdown', 'SVG Animation', 'GitHub'],
  },
  {
    name: 'E-commerce-website',
    category: 'web',
    categoryLabel: 'Web & Interactive',
    accent: 'linear-gradient(90deg, #5b8cff, #915eff)',
    featured: false,
    fork: true,
    githubLink: 'https://github.com/Y1522/E-commerce-website',
    liveUrl: null,
    description:
      'Public e-commerce website repository forked on GitHub for web storefront exploration and practice.',
    technologies: ['Web', 'GitHub Fork'],
  },
];

const SKILL_DOMAINS = [
  {
    icon: '📊',
    title: 'Data Science & Big Data',
    desc: 'End-to-end pipelines from raw WARC/NOAA ingestion to analytics and forecasting.',
    accent: 'linear-gradient(90deg, #00abfa, #2dd4bf)',
    items: [
      { name: 'Python', tier: 'core' },
      { name: 'Pandas & NumPy', tier: 'core' },
      { name: 'Apache Spark / PySpark', tier: 'proficient' },
      { name: 'Hadoop & HDFS', tier: 'hands-on' },
      { name: 'WARC Chunking', tier: 'hands-on' },
      { name: 'Matplotlib', tier: 'proficient' },
      { name: 'SAS', tier: 'proficient' },
    ],
  },
  {
    icon: '🧠',
    title: 'AI, ML & CS Fundamentals',
    desc: 'Strong algorithmic foundations powering intelligent models and search solvers.',
    accent: 'linear-gradient(90deg, #915eff, #ec4899)',
    items: [
      { name: 'Scikit-learn', tier: 'proficient' },
      { name: 'Regression & Classification', tier: 'proficient' },
      { name: 'Clustering (K-Medoids)', tier: 'proficient' },
      { name: 'Data Structures & Algorithms', tier: 'core' },
      { name: 'A* / BFS Search', tier: 'proficient' },
      { name: 'Problem Solving', tier: 'core' },
    ],
  },
  {
    icon: '💻',
    title: 'Web & Interactive 3D',
    desc: 'Responsive, high-craft UIs and real-time 3D experiences shipped to Vercel & Firebase.',
    accent: 'linear-gradient(90deg, #5b8cff, #915eff)',
    items: [
      { name: 'React 18', tier: 'proficient' },
      { name: 'Three.js / R3F', tier: 'proficient' },
      { name: 'JavaScript', tier: 'proficient' },
      { name: 'TypeScript', tier: 'hands-on' },
      { name: 'HTML5 & CSS3', tier: 'core' },
      { name: 'Framer Motion', tier: 'proficient' },
      { name: 'Styled Components', tier: 'proficient' },
      { name: 'Firebase Hosting', tier: 'hands-on' },
    ],
  },
  {
    icon: '🤖',
    title: 'Robotics, Embedded & IT/AV',
    desc: 'Hardware prototyping, STEM coaching, competition judging, and live event engineering.',
    accent: 'linear-gradient(90deg, #2dd4bf, #00abfa)',
    items: [
      { name: 'LEGO Mindstorms', tier: 'core' },
      { name: 'C++ (Arduino)', tier: 'proficient' },
      { name: 'IoT Basics', tier: 'hands-on' },
      { name: 'Robotics Judging', tier: 'core' },
      { name: 'Networking & IT Support', tier: 'proficient' },
      { name: 'AV Systems Setup', tier: 'proficient' },
    ],
  },
  {
    icon: '🛠️',
    title: 'Languages, Software & Workflow',
    desc: 'Core software engineering tools for collaboration, desktop apps, and deployment.',
    accent: 'linear-gradient(90deg, #f59e0b, #915eff)',
    items: [
      { name: 'Git & GitHub', tier: 'core' },
      { name: 'Java (GUI & DB)', tier: 'proficient' },
      { name: 'Tkinter', tier: 'proficient' },
      { name: 'Vercel Deployment', tier: 'proficient' },
      { name: 'Event Systems Ops', tier: 'core' },
    ],
  },
];

const PROJECT_FILTERS = [
  { id: 'all', label: 'All Repos' },
  { id: 'featured', label: '★ Featured' },
  { id: 'dataScience', label: 'Data Science' },
  { id: 'machineLearning', label: 'ML & AI' },
  { id: 'web', label: 'Web & Interactive' },
  { id: 'systems', label: 'Systems' },
  { id: 'profile', label: 'Profile' },
];

const inferCategory = (repo) => {
  const txt = `${repo.name} ${repo.description || ''} ${repo.language || ''}`.toLowerCase();
  if (/data|weather|cardio|sas|spark|hadoop|warc/.test(txt)) {
    return { category: 'dataScience', categoryLabel: 'Data Science', accent: 'linear-gradient(90deg, #00abfa, #2dd4bf)' };
  }
  if (/ml|machine|ai|puzzle|regression/.test(txt)) {
    return { category: 'machineLearning', categoryLabel: 'ML & AI', accent: 'linear-gradient(90deg, #915eff, #ec4899)' };
  }
  if (/java|database|flight|system/.test(txt)) {
    return { category: 'systems', categoryLabel: 'Software & Systems', accent: 'linear-gradient(90deg, #f59e0b, #ef4444)' };
  }
  return { category: 'web', categoryLabel: 'Web & Interactive', accent: 'linear-gradient(90deg, #5b8cff, #915eff)' };
};

const Resume = ({ activeTab: controlledTab, onTabChange }) => {
  const [internalTab, setInternalTab] = useState('experience');
  const [projectFilter, setProjectFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [syncState, setSyncState] = useState('snapshot');
  const activeTab = controlledTab || internalTab;

  const setActiveTab = (tab) => {
    if (onTabChange) onTabChange(tab);
    else setInternalTab(tab);
  };

  const [ref, inView] = useInView({
    threshold: 0.06,
    triggerOnce: true,
  });

  // Live GitHub sync: merges any brand-new public repos automatically without losing curated descriptions
  useEffect(() => {
    let cancelled = false;
    const syncRepos = async () => {
      try {
        const res = await fetch('https://api.github.com/users/Y1522/repos?per_page=100&sort=pushed');
        if (!res.ok) return;
        const data = await res.json();
        if (!Array.isArray(data) || cancelled) return;

        setProjects((prev) => {
          const existingNames = new Set(prev.map((p) => p.name.toLowerCase()));
          const merged = prev.map((p) => {
            const match = data.find((r) => r.name.toLowerCase() === p.name.toLowerCase());
            if (!match) return p;
            return {
              ...p,
              liveUrl: p.liveUrl || (match.homepage && match.homepage.trim() ? match.homepage.trim() : null),
              fork: Boolean(match.fork),
            };
          });
          const extras = data
            .filter((r) => !existingNames.has(r.name.toLowerCase()))
            .map((r) => {
              const meta = inferCategory(r);
              return {
                name: r.name,
                ...meta,
                featured: false,
                fork: Boolean(r.fork),
                githubLink: r.html_url,
                liveUrl: r.homepage && r.homepage.trim() ? r.homepage.trim() : null,
                description: r.description || 'Public GitHub repository by Youssef Sayed (@Y1522).',
                technologies: [r.language || 'Code', ...(r.fork ? ['GitHub Fork'] : ['GitHub'])],
              };
            });
          return [...merged, ...extras];
        });
        setSyncState('live');
      } catch {
        // Keep curated snapshot silently if offline/rate-limited
      }
    };
    syncRepos();
    return () => { cancelled = true; };
  }, []);

  const totalExpCount = PROFESSIONAL_EXPERIENCE.length + VOLUNTEERING_EXPERIENCE.length;
  const totalSkillCount = SKILL_DOMAINS.reduce((sum, d) => sum + d.items.length, 0);

  const tabs = [
    { id: 'experience', label: 'Experience', count: totalExpCount },
    { id: 'projects', label: 'My Projects', count: projects.length },
    { id: 'education', label: 'Education', count: EDUCATION_DATA.length },
    { id: 'skills', label: 'Skills', count: totalSkillCount },
  ];

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      const catOk =
        projectFilter === 'all'
          ? true
          : projectFilter === 'featured'
          ? p.featured
          : p.category === projectFilter;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [projects, projectFilter, searchQuery]);

  const renderTimeline = (data, keyPrefix) => (
    <TimelineContainer>
      {data.map((item, index) => (
        <TimelineItem
          key={`${keyPrefix}-${item.title}-${index}`}
          $alignRight={index % 2 === 1}
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, delay: index * 0.06 }}
        >
          <TimelineDot $active={item.active} />
          <TimelineCard $highlight={item.active} whileHover={{ scale: 1.012 }}>
            <CardMetaRow>
              <TimelineDate>{item.date}</TimelineDate>
              {item.badge && (
                <TypeBadge $tone={item.badgeTone}>
                  {item.active && <span className="dot" />}
                  {item.badge}
                </TypeBadge>
              )}
            </CardMetaRow>
            <TimelineTitle>{item.title}</TimelineTitle>
            <TimelineSubtitle>{item.company || item.institution}</TimelineSubtitle>
            <TimelineBullets>
              {item.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </TimelineBullets>
            {item.tags && (
              <TagList>
                {item.tags.map((t) => (
                  <MiniTag key={t}>{t}</MiniTag>
                ))}
              </TagList>
            )}
          </TimelineCard>
        </TimelineItem>
      ))}
    </TimelineContainer>
  );

  return (
    <ResumeSection id="resume" ref={ref}>
      <ContentContainer>
        <SectionHeader
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <Eyebrow>02 · Experience, Projects &amp; Stack</Eyebrow>
          <SectionTitle>
            My <span>Resume</span>
          </SectionTitle>
        </SectionHeader>

        <TabsWrapper>
          <Tabs role="tablist" aria-label="Resume sections">
            {tabs.map((tab) => (
              <Tab
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                $active={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
              >
                {activeTab === tab.id && (
                  <TabIndicator
                    layoutId="activeResumeTab"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span>{tab.label}</span>
                <TabCount $active={activeTab === tab.id}>{tab.count}</TabCount>
              </Tab>
            ))}
          </Tabs>
        </TabsWrapper>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            {activeTab === 'experience' && (
              <>
                <SubSectionBlock>
                  <SubSectionHeader>
                    <SubSectionTitle>
                      <span>💼</span> Professional Experience
                    </SubSectionTitle>
                    <SubSectionBadge $variant="pro">
                      2 Current · 1 Completed
                    </SubSectionBadge>
                  </SubSectionHeader>
                  {renderTimeline(PROFESSIONAL_EXPERIENCE, 'pro')}
                </SubSectionBlock>

                <SubSectionBlock>
                  <SubSectionHeader>
                    <SubSectionTitle>
                      <span>🤝</span> Volunteering Experience
                    </SubSectionTitle>
                    <SubSectionBadge $variant="vol">
                      {VOLUNTEERING_EXPERIENCE.length} Roles · Through 2026
                    </SubSectionBadge>
                  </SubSectionHeader>
                  {renderTimeline(VOLUNTEERING_EXPERIENCE, 'vol')}
                </SubSectionBlock>
              </>
            )}

            {activeTab === 'projects' && (
              <div>
                <ProjectsToolbar>
                  <SearchRow>
                    <SearchInput
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search repos by name, tech (Python, Spark, React, Java)..."
                      aria-label="Search repositories"
                    />
                    <SyncPill>
                      <span>●</span>
                      {syncState === 'live'
                        ? `Live GitHub · ${projects.length} Repos`
                        : `${projects.length} Public Repos`}
                    </SyncPill>
                  </SearchRow>

                  <FilterBar>
                    {PROJECT_FILTERS.map((f) => {
                      const count =
                        f.id === 'all'
                          ? projects.length
                          : f.id === 'featured'
                          ? projects.filter((p) => p.featured).length
                          : projects.filter((p) => p.category === f.id).length;
                      if (count === 0) return null;
                      return (
                        <FilterPill
                          key={f.id}
                          $active={projectFilter === f.id}
                          onClick={() => setProjectFilter(f.id)}
                        >
                          {f.label} ({count})
                        </FilterPill>
                      );
                    })}
                  </FilterBar>
                </ProjectsToolbar>

                {filteredProjects.length === 0 ? (
                  <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem 0' }}>
                    No repositories match "{searchQuery}". Try another keyword or filter.
                  </p>
                ) : (
                  <ProjectsGrid>
                    <AnimatePresence mode="popLayout">
                      {filteredProjects.map((project, idx) => (
                        <ProjectCard
                          key={project.name}
                          layout
                          $accent={project.accent}
                          $featured={project.featured}
                          initial={{ opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.96 }}
                          transition={{ duration: 0.24, delay: Math.min(idx * 0.025, 0.2) }}
                          whileHover={{ y: -5 }}
                        >
                          <ProjectMetaRow>
                            <CategoryBadge>{project.categoryLabel}</CategoryBadge>
                            <StatusTags>
                              {project.featured && <FeaturedBadge>★ Featured</FeaturedBadge>}
                              {project.fork && <ForkBadge>Fork</ForkBadge>}
                            </StatusTags>
                          </ProjectMetaRow>
                          <ProjectTitle>{project.name}</ProjectTitle>
                          <ProjectDesc>{project.description}</ProjectDesc>
                          <TechRow>
                            {project.technologies.map((tech) => (
                              <TechTag key={tech}>{tech}</TechTag>
                            ))}
                          </TechRow>
                          <ProjectActions>
                            {project.liveUrl && (
                              <ProjectLink
                                $primary
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                Live Demo ↗
                              </ProjectLink>
                            )}
                            <ProjectLink
                              href={project.githubLink}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              GitHub ↗
                            </ProjectLink>
                          </ProjectActions>
                        </ProjectCard>
                      ))}
                    </AnimatePresence>
                  </ProjectsGrid>
                )}
              </div>
            )}

            {activeTab === 'education' && renderTimeline(EDUCATION_DATA, 'edu')}

            {activeTab === 'skills' && (
              <>
                <SkillMatrixGrid>
                  {SKILL_DOMAINS.map((domain, idx) => (
                    <SkillDomainCard
                      key={domain.title}
                      $accent={domain.accent}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                    >
                      <DomainHeader>
                        <DomainIcon>{domain.icon}</DomainIcon>
                        <DomainTitle>{domain.title}</DomainTitle>
                      </DomainHeader>
                      <DomainDesc>{domain.desc}</DomainDesc>
                      <SkillChipGrid>
                        {domain.items.map((item) => (
                          <SkillChip key={item.name} $tier={item.tier}>
                            <span>{item.name}</span>
                            <em>{item.tier}</em>
                          </SkillChip>
                        ))}
                      </SkillChipGrid>
                    </SkillDomainCard>
                  ))}
                </SkillMatrixGrid>

                <SkillLegend>
                  <span><strong style={{ color: '#7af0df' }}>● CORE</strong> Daily strength</span>
                  <span><strong style={{ color: '#7fd8ff' }}>● PROFICIENT</strong> Built shipped projects</span>
                  <span><strong style={{ color: '#b4c0e6' }}>● HANDS-ON</strong> Active internship / coursework</span>
                </SkillLegend>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </ContentContainer>
    </ResumeSection>
  );
};

export default Resume;
