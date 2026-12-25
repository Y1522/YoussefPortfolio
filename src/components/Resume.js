import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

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
  background: rgba(13, 19, 44, 0.72);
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
  padding: 0.65rem 1.25rem;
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
  background: linear-gradient(120deg, rgba(145, 94, 255, 0.42), rgba(0, 171, 250, 0.32));
  border: 1px solid rgba(145, 94, 255, 0.48);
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

const TimelineContainer = styled.div`
  position: relative;
  max-width: 900px;
  margin: 0 auto;
  padding: 1rem 0;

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
      rgba(145, 94, 255, 0.8) 15%,
      rgba(0, 171, 250, 0.8) 85%,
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
  margin-bottom: 2.25rem;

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
  background: linear-gradient(135deg, #915eff, #00abfa);
  border: 3px solid var(--bg-deep);
  left: calc(50% - 8px);
  top: 26px;
  box-shadow: 0 0 0 4px rgba(145, 94, 255, 0.2), 0 0 18px rgba(0, 171, 250, 0.6);
  z-index: 2;

  @media (max-width: 768px) {
    left: 8px;
  }
`;

const TimelineCard = styled(motion.div)`
  width: calc(50% - 2.2rem);
  padding: 1.6rem 1.75rem;
  background: var(--surface-glass);
  backdrop-filter: blur(16px);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-glass);
  transition: border-color 0.25s ease, transform 0.25s ease;

  &:hover {
    border-color: rgba(145, 94, 255, 0.5);
    transform: translateY(-4px);
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const TimelineDate = styled.span`
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--accent-cyan);
  background: rgba(0, 171, 250, 0.12);
  border: 1px solid rgba(0, 171, 250, 0.25);
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  margin-bottom: 0.85rem;
`;

const TimelineTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.3rem;
`;

const TimelineSubtitle = styled.h4`
  font-size: 0.95rem;
  font-weight: 500;
  color: #b794ff;
  margin-bottom: 0.85rem;
`;

const TimelineText = styled.p`
  font-size: 0.94rem;
  color: var(--text-secondary);
  line-height: 1.68;
  white-space: pre-line;
`;

const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.6rem;
  margin-bottom: 2.25rem;
`;

const FilterPill = styled.button`
  padding: 0.48rem 1rem;
  border-radius: 999px;
  border: 1px solid
    ${(props) =>
      props.$active ? 'rgba(0, 171, 250, 0.55)' : 'var(--border-subtle)'};
  background: ${(props) =>
    props.$active ? 'rgba(0, 171, 250, 0.16)' : 'rgba(13, 19, 44, 0.55)'};
  color: ${(props) => (props.$active ? '#ffffff' : 'var(--text-secondary)')};
  font-family: var(--font-mono);
  font-size: 0.8rem;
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
  gap: 1.5rem;
`;

const ProjectCard = styled(motion.article)`
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--surface-glass);
  backdrop-filter: blur(16px);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 1.7rem;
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
    opacity: 0.85;
  }

  &:hover {
    border-color: rgba(145, 94, 255, 0.5);
    box-shadow: 0 22px 48px rgba(0, 0, 0, 0.42);
  }
`;

const ProjectMetaRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.9rem;
`;

const CategoryBadge = styled.span`
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  background: rgba(145, 94, 255, 0.14);
  border: 1px solid rgba(145, 94, 255, 0.3);
  color: #d6c8ff;
`;

const ProjectTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.65rem;
  word-break: break-word;
`;

const ProjectDesc = styled.p`
  font-size: 0.92rem;
  color: var(--text-secondary);
  line-height: 1.65;
  margin-bottom: 1.2rem;
  flex-grow: 1;
`;

const TechRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 1.35rem;
`;

const TechTag = styled.span`
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--accent-cyan);
  background: rgba(0, 171, 250, 0.09);
  border: 1px solid rgba(0, 171, 250, 0.22);
  padding: 0.22rem 0.6rem;
  border-radius: 8px;
`;

const ProjectLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  width: 100%;
  padding: 0.7rem 1rem;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-subtle);
  color: var(--text-primary);
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.22s ease;

  &:hover {
    background: linear-gradient(120deg, rgba(145, 94, 255, 0.35), rgba(0, 171, 250, 0.3));
    border-color: rgba(0, 171, 250, 0.5);
    color: #ffffff;
  }
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1.25rem;
`;

const SkillCard = styled(motion.div)`
  background: var(--surface-glass);
  backdrop-filter: blur(14px);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 1.35rem 1.45rem;
  transition: border-color 0.25s ease, transform 0.25s ease;

  &:hover {
    border-color: rgba(0, 171, 250, 0.42);
    transform: translateY(-3px);
  }
`;

const SkillHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 0.75rem;
`;

const SkillName = styled.span`
  font-weight: 600;
  font-size: 0.98rem;
  color: var(--text-primary);
`;

const SkillPercent = styled.span`
  font-family: var(--font-mono);
  font-size: 0.84rem;
  color: var(--accent-cyan);
`;

const SkillBarBg = styled.div`
  width: 100%;
  height: 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.07);
  overflow: hidden;
`;

const SkillBarFill = styled(motion.div)`
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #915eff, #5b8cff, #00abfa);
  transform-origin: left;
`;

const EXPERIENCE_DATA = [
  {
    date: '2026',
    title: 'Events Specialist',
    company: 'Events and Outreach Unit, BA PSC',
    description:
      'Working as Events Specialist which means organizing and planning large-scale educational and scientific events, and creating and managing the online organizing system.',
  },
  {
    date: '2026',
    title: 'Part Time Organizer',
    company: 'Icom Group',
    description:
      'Part of the IT and AV teams dealing with real-world projects and event setup.',
  },
  {
    date: '2026',
    title: 'Robotics Instructor',
    company: 'Innov Academy',
    description:
      'Teaching children and teenagers robotics, AI, coding, and IoT during interactive sessions.',
  },
  {
    date: '2017 - Present',
    title: 'Volunteer',
    company: 'Bibliotheca Alexandrina',
    description:
      "Volunteering at the Children's Library.\nCreating and presenting scientific content in an engaging and fun way for children aged 6–11.\nConducting workshops such as Web Land, Make Your Own Game, AI Sites, and more for children aged 9–11.",
  },
  {
    date: '2023 - Present',
    title: 'Volunteer',
    company: 'Bibliotheca Alexandrina',
    description:
      'Volunteering at the Planetarium Science Center.\nCreating and presenting scientific content in an engaging and fun way for participants aged 6–18.\nMentoring teams in robotics competitions, including FLL Challenge and Robofest.\nOrganizing and planning large-scale educational and scientific events.',
  },
  {
    date: '2025',
    title: 'IT Volunteer',
    company: 'Techne Summit Alexandria',
    description:
      'As an IT team member, I contributed to the setup and maintenance of network infrastructure, managed audio-visual equipment and presentation systems, and provided real-time technical support during large-scale events. By troubleshooting hardware, network, and AV issues and collaborating closely with the IT team, I helped ensure smooth technical operations and a seamless experience for attendees, speakers, and event organizers.',
  },
  {
    date: '2025 - 2026',
    title: 'JUDGE',
    company: 'Robotics Competitions',
    description:
      '(MRC, OREC, Guins Cup, RoboCup) Judging robotics competitions, providing feedback and guidance to participants, and helping them improve their skills.',
  },
];

const EDUCATION_DATA = [
  {
    date: '2024 - Present',
    title: 'Student of Computers and Data Science',
    institution: 'Alexandria University',
    description:
      'Studied computer science fundamentals, algorithms, data structures, and web technologies.',
  },
  {
    date: '2026 - Present',
    title: 'Big Data intern',
    institution: 'NTI',
    description: 'Learning Hadoop, Spark, and more.',
  },
];

const ALL_PROJECTS = [
  {
    category: 'dataScience',
    categoryLabel: 'Data Science',
    accent: 'linear-gradient(90deg, #00abfa, #2dd4bf)',
    name: 'WeatherPulse-DataScience',
    githubLink: 'https://github.com/Y1522/WeatherPulse-DataScience',
    description:
      'A complete data science pipeline for weather analytics using NOAA data, including data acquisition, preprocessing, EDA, visualization, and machine learning forecasting.',
    technologies: ['Python', 'Data Science', 'Machine Learning', 'Data Visualization'],
  },
  {
    category: 'dataScience',
    categoryLabel: 'Data Science',
    accent: 'linear-gradient(90deg, #00abfa, #2dd4bf)',
    name: 'cardio-risk-analysis',
    githubLink: 'https://github.com/Y1522/cardio-risk-analysis',
    description:
      'Cardio Risk Analysis is a data mining and machine learning project focused on analyzing cardiovascular health data using preprocessing, feature scaling, clustering algorithms, and logistic regression to discover hidden patterns and predict potential health risks.',
    technologies: ['Python', 'Logistic Regression', 'K-Medoids', 'Scikit-learn', 'Pandas', 'Matplotlib'],
  },
  {
    category: 'dataScience',
    categoryLabel: 'Data Science',
    accent: 'linear-gradient(90deg, #00abfa, #2dd4bf)',
    name: 'car-price-prediction-sas',
    githubLink: 'https://github.com/Y1522/car-price-prediction-sas',
    description:
      'End-to-end SAS data science and machine learning project for used car price prediction and price category classification using preprocessing, feature engineering, regression, and multinomial logistic models.',
    technologies: ['SAS', 'Data Science', 'Feature Engineering', 'Regression'],
  },
  {
    category: 'machineLearning',
    categoryLabel: 'Machine Learning',
    accent: 'linear-gradient(90deg, #915eff, #ec4899)',
    name: 'AI-vs-Human-Puzzle',
    githubLink: 'https://github.com/Y1522/AI-vs-Human-Puzzle',
    description:
      'An interactive 8-puzzle game built with Python and Tkinter, featuring AI-powered solving using A* and BFS algorithms. Challenge yourself, watch the AI solve puzzles in real time, or compete against intelligent search algorithms in an exciting race mode.',
    technologies: ['Python', 'Tkinter', 'A*', 'BFS'],
  },
  {
    category: 'machineLearning',
    categoryLabel: 'Machine Learning',
    accent: 'linear-gradient(90deg, #915eff, #ec4899)',
    name: 'housing-price-regression',
    githubLink: 'https://github.com/Y1522/housing-price-regression',
    description:
      'Machine learning regression project analyzing the California Housing dataset using exploratory data analysis, preprocessing, feature engineering, and regression modeling for house price prediction.',
    technologies: ['Python', 'Linear Regression', 'Pandas', 'Matplotlib'],
  },
  {
    category: 'web',
    categoryLabel: 'Web',
    accent: 'linear-gradient(90deg, #5b8cff, #915eff)',
    name: 'Science_Festivity-25',
    githubLink: 'https://github.com/Y1522/Science_Festivity-25',
    description:
      'An interactive educational website developed for Science Festivity 2025, showcasing the achievements of Arab scientists during the Golden Age of Islam. Features multilingual support, educational games, an AI-powered chatbot assistant AND an interactive map. (Note: This website is optimized for mobile users only)',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Firebase Hosting'],
  },
  {
    category: 'web',
    categoryLabel: 'Web',
    accent: 'linear-gradient(90deg, #5b8cff, #915eff)',
    name: 'Portfolio Website',
    githubLink: 'https://github.com/Y1522/YoussefPortfolio',
    description:
      'A modern, responsive portfolio website built with React, Three.js, and Framer Motion. Features interactive 3D elements, smooth animations, and a clean, professional design.',
    technologies: ['React', 'Three.js', 'Framer Motion', 'Styled Components', 'CSS3'],
  },
];

const SKILLS_DATA = [
  { name: 'Python', percentage: 95 },
  { name: 'HTML / CSS', percentage: 95 },
  { name: 'Mindstorm', percentage: 90 },
  { name: 'Git / GitHub', percentage: 85 },
  { name: 'JavaScript', percentage: 80 },
  { name: 'Java', percentage: 80 },
  { name: 'C++ (Arduino)', percentage: 80 },
  { name: 'React & Three.js', percentage: 80 },
  { name: 'Data Structures & Algorithms', percentage: 80 },
  { name: 'Problem Solving', percentage: 80 },
  { name: 'AI & ML', percentage: 80 },
  { name: 'IT', percentage: 80 },
  { name: 'Robotics', percentage: 80 },
];

const PROJECT_FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'dataScience', label: 'Data Science' },
  { id: 'machineLearning', label: 'Machine Learning' },
  { id: 'web', label: 'Web' },
];

const Resume = ({ activeTab: controlledTab, onTabChange }) => {
  const [internalTab, setInternalTab] = useState('experience');
  const [projectFilter, setProjectFilter] = useState('all');
  const activeTab = controlledTab || internalTab;

  const setActiveTab = (tab) => {
    if (onTabChange) {
      onTabChange(tab);
    } else {
      setInternalTab(tab);
    }
  };

  const [ref, inView] = useInView({
    threshold: 0.08,
    triggerOnce: true,
  });

  const tabs = [
    { id: 'experience', label: 'Experience', count: EXPERIENCE_DATA.length },
    { id: 'projects', label: 'My Projects', count: ALL_PROJECTS.length },
    { id: 'education', label: 'Education', count: EDUCATION_DATA.length },
    { id: 'skills', label: 'Skills', count: SKILLS_DATA.length },
  ];

  const filteredProjects =
    projectFilter === 'all'
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((p) => p.category === projectFilter);

  const renderTimeline = (data) => (
    <TimelineContainer>
      {data.map((item, index) => (
        <TimelineItem
          key={`${item.title}-${item.date}-${index}`}
          $alignRight={index % 2 === 1}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.06 }}
        >
          <TimelineDot />
          <TimelineCard whileHover={{ scale: 1.015 }}>
            <TimelineDate>{item.date}</TimelineDate>
            <TimelineTitle>{item.title}</TimelineTitle>
            <TimelineSubtitle>{item.company || item.institution}</TimelineSubtitle>
            <TimelineText>{item.description}</TimelineText>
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
          <Eyebrow>02 · Journey & Work</Eyebrow>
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
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
          >
            {activeTab === 'experience' && renderTimeline(EXPERIENCE_DATA)}

            {activeTab === 'projects' && (
              <div>
                <FilterBar>
                  {PROJECT_FILTERS.map((f) => {
                    const count =
                      f.id === 'all'
                        ? ALL_PROJECTS.length
                        : ALL_PROJECTS.filter((p) => p.category === f.id).length;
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

                <ProjectsGrid>
                  <AnimatePresence mode="popLayout">
                    {filteredProjects.map((project, idx) => (
                      <ProjectCard
                        key={project.name}
                        layout
                        $accent={project.accent}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.28, delay: idx * 0.04 }}
                        whileHover={{ y: -5 }}
                      >
                        <ProjectMetaRow>
                          <CategoryBadge>{project.categoryLabel}</CategoryBadge>
                        </ProjectMetaRow>
                        <ProjectTitle>{project.name}</ProjectTitle>
                        <ProjectDesc>{project.description}</ProjectDesc>
                        <TechRow>
                          {project.technologies.map((tech) => (
                            <TechTag key={tech}>{tech}</TechTag>
                          ))}
                        </TechRow>
                        <ProjectLink
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View on GitHub <span>↗</span>
                        </ProjectLink>
                      </ProjectCard>
                    ))}
                  </AnimatePresence>
                </ProjectsGrid>
              </div>
            )}

            {activeTab === 'education' && renderTimeline(EDUCATION_DATA)}

            {activeTab === 'skills' && (
              <SkillsGrid>
                {SKILLS_DATA.map((skill, index) => (
                  <SkillCard
                    key={skill.name}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.04 }}
                  >
                    <SkillHeader>
                      <SkillName>{skill.name}</SkillName>
                      <SkillPercent>{skill.percentage}%</SkillPercent>
                    </SkillHeader>
                    <SkillBarBg>
                      <SkillBarFill
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: skill.percentage / 100 }}
                        transition={{ duration: 0.8, delay: index * 0.04 + 0.1, ease: 'easeOut' }}
                      />
                    </SkillBarBg>
                  </SkillCard>
                ))}
              </SkillsGrid>
            )}
          </motion.div>
        </AnimatePresence>
      </ContentContainer>
    </ResumeSection>
  );
};

export default Resume;
