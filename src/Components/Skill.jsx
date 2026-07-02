import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaCode, 
  FaBriefcase, 
  FaCoffee, 
  FaStar,
  FaLaptopCode,
  FaServer,
  FaDatabase,
  FaWrench,
  FaHandshake,
  FaLightbulb,
  FaComments,
  FaUsers,
  FaClock,
  FaSync,
  FaRocket,
  FaShieldAlt,
  FaBullseye,
  FaLink
} from 'react-icons/fa';
import { 
  SiHtml5, 
  SiCss3, 
  SiJavascript, 
  SiReact, 
  SiTailwindcss, 
  SiNextdotjs, 
  SiNodedotjs, 
  SiExpress, 
  SiMongodb, 
  SiFirebase, 
  SiMysql, 
  SiGit, 
  SiPostman, 
  SiFigma, 
  SiDocker 
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

import '../styles/Skill.css';

function Skill() {
  const [activeFilter, setActiveFilter] = useState('All Skills');

  const filters = ['All Skills', 'Frontend', 'Backend', 'Database', 'Tools & Others', 'Soft Skills'];

  const stats = [
    { num: '10+', label: 'Core Technologies', icon: FaCode },
    { num: '15+', label: 'Completed Projects', icon: FaBriefcase },
    { num: '200+', label: 'Coding Hours', icon: FaCoffee },
    { num: 'Always', label: 'Learning', icon: FaStar }
  ];

  const features = [
    { title: 'Clean Code', desc: 'Writing optimized and efficient code.', icon: FaCode },
    { title: 'Scalable Architecture', desc: 'Building apps that grow with your needs.', icon: FaShieldAlt },
    { title: 'Problem Solving', desc: 'Turning challenges into smart solutions.', icon: FaLightbulb },
    { title: 'Continuous Learning', desc: 'Always adapting to new technologies.', icon: FaRocket }
  ];

  const skillCards = [
    {
      category: 'Frontend',
      title: 'Frontend Development',
      description: 'Building responsive and interactive user interfaces.',
      icon: FaLaptopCode,
      theme: 'theme-blue',
      badge: '6+ Skills',
      skills: [
        { name: 'HTML5', level: 'Production Ready', percent: 95, icon: SiHtml5 },
        { name: 'CSS3', level: 'Production Ready', percent: 90, icon: SiCss3 },
        { name: 'JavaScript', level: 'Daily Use', percent: 85, icon: SiJavascript },
        { name: 'React.js', level: 'Production Ready', percent: 90, icon: SiReact },
        { name: 'Tailwind CSS', level: 'Daily Use', percent: 85, icon: SiTailwindcss },
        { name: 'Next.js', level: 'Learning', percent: 65, icon: SiNextdotjs },
      ]
    },
    {
      category: 'Backend',
      title: 'Backend Development',
      description: 'Creating robust and scalable server-side logic.',
      icon: FaServer,
      theme: 'theme-green',
      badge: '4+ Skills',
      skills: [
        { name: 'Node.js', level: 'Daily Use', percent: 80, icon: SiNodedotjs },
        { name: 'Express.js', level: 'Project Experience', percent: 75, icon: SiExpress },
        { name: 'REST APIs', level: 'Production Ready', percent: 90, icon: FaLink },
        { name: 'NextAuth.js', level: 'Learning', percent: 60, icon: SiNextdotjs },
      ]
    },
    {
      category: 'Database',
      title: 'Database Technologies',
      description: 'Storing and managing data efficiently.',
      icon: FaDatabase,
      theme: 'theme-purple',
      badge: '3+ Skills',
      skills: [
        { name: 'MongoDB', level: 'Project Experience', percent: 75, icon: SiMongodb },
        { name: 'Firebase', level: 'Project Experience', percent: 70, icon: SiFirebase },
        { name: 'MySQL', level: 'Basic', percent: 50, icon: SiMysql },
      ]
    },
    {
      category: 'Tools & Others',
      title: 'Tools & Others',
      description: 'Development tools and productivity boosters.',
      icon: FaWrench,
      theme: 'theme-pink',
      badge: '5+ Skills',
      skills: [
        { name: 'Git & GitHub', level: 'Advanced Workflow', percent: 85, icon: SiGit },
        { name: 'VS Code', level: 'Daily Use', percent: 95, icon: VscVscode },
        { name: 'Postman', level: 'Project Experience', percent: 80, icon: SiPostman },
        { name: 'Figma', level: 'Basic', percent: 60, icon: SiFigma },
        { name: 'Docker', level: 'Learning', percent: 40, icon: SiDocker },
      ]
    },
    {
      category: 'Soft Skills',
      title: 'Soft Skills',
      description: 'Values and habits that drive my work.',
      icon: FaHandshake,
      theme: 'theme-gold',
      badge: '5+ Skills',
      skills: [
        { name: 'Problem Solving', level: 'Daily Use', percent: 90, icon: FaLightbulb },
        { name: 'Communication', level: 'Project Experience', percent: 85, icon: FaComments },
        { name: 'Teamwork', level: 'Production Ready', percent: 95, icon: FaUsers },
        { name: 'Time Management', level: 'Advanced Workflow', percent: 80, icon: FaClock },
        { name: 'Adaptability', level: 'Always Learning', percent: 90, icon: FaSync },
      ]
    }
  ];

  const filteredCards = activeFilter === 'All Skills' 
    ? skillCards 
    : skillCards.filter(card => card.category === activeFilter);

  return (
    <section id="skills">
      <div className="ambient-blob-1"></div>
      <div className="ambient-blob-2"></div>
      <div className="ambient-blob-3"></div>

      <div className="skills-max-width">
        
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center gap-header-stats"
        >
          <span className="skill-section-label">WHAT I DO BEST</span>
          <h2 className="skill-section-title">
            My <span className="skill-text-gradient">Skills</span>
          </h2>
          <p className="skill-intro-text">
            Technologies and tools I use to bring ideas to life and build high-performance, scalable, and beautiful web applications.
          </p>
        </motion.header>

        {/* Statistics Row */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
          className="stats-row gap-stats-filters"
        >
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="stat-item">
                <div className="stat-icon-wrapper text-cyan-400">
                  <Icon />
                </div>
                <div className="stat-number">{stat.num}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            );
          })}
        </motion.div>

        {/* Filters */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="filter-container gap-filters-cards"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Cards Grid */}
        <motion.div layout className="skills-grid gap-cards-banner">
          <AnimatePresence mode='popLayout'>
            {filteredCards.map((card) => {
              const HeaderIcon = card.icon;
              return (
                <motion.article
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={card.title}
                  className={`skill-card ${card.theme}`}
                >
                  <div className="card-header">
                    <div className="card-header-icon">
                      <HeaderIcon />
                    </div>
                    <div className="card-title-group">
                      <h3 className="card-title">
                        {card.title}
                        <span className="card-title-dot"></span>
                      </h3>
                    </div>
                  </div>
                  
                  <p className="card-description">{card.description}</p>
                  <div className="card-divider"></div>

                  <div className="skill-list">
                    {card.skills.map((skill, sIdx) => {
                      const SkillIcon = skill.icon;
                      return (
                        <div key={sIdx} className="skill-row">
                          <div className="skill-meta">
                            <div className="skill-name-group">
                              <SkillIcon className="skill-logo text-slate-300" />
                              <span className="skill-name">{skill.name}</span>
                            </div>
                            <span className="skill-level-text">{skill.level}</span>
                          </div>
                          <div className="progress-track">
                            <motion.div 
                              className="progress-fill"
                              initial={{ scaleX: 0 }}
                              whileInView={{ scaleX: 1 }}
                              transition={{ duration: 1, ease: "easeOut", delay: 0.2 + (sIdx * 0.1) }}
                              viewport={{ once: true }}
                              style={{ width: `${skill.percent}%` }}
                            ></motion.div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <span className="card-badge">{card.badge}</span>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Feature Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="feature-banner"
        >
          {features.map((feature, idx) => {
            const FIcon = feature.icon;
            return (
              <div key={idx} className="feature-block">
                <div className="feature-icon-wrapper">
                  <FIcon />
                </div>
                <h4 className="feature-title">{feature.title}</h4>
                <p className="feature-desc">{feature.desc}</p>
              </div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}

export default Skill;
