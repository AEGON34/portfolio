import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaCode, 
  FaServer, 
  FaDatabase, 
  FaWrench, 
  FaCheck,
  FaBullseye,
  FaEdit,
  FaBug,
  FaRocket,
  FaBriefcase,
  FaTrophy
} from 'react-icons/fa';
import '../styles/About.css';

function About() {
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const services = [
    {
      title: 'Frontend Development',
      description: 'Building responsive and interactive user interfaces with modern technologies.',
      icon: FaCode,
      color: 'blue'
    },
    {
      title: 'Backend Development',
      description: 'Creating robust APIs and server-side logic with Node.js & Express.',
      icon: FaServer,
      color: 'green'
    },
    {
      title: 'Database Management',
      description: 'Designing and managing databases for secure and efficient data flow.',
      icon: FaDatabase,
      color: 'purple'
    },
    {
      title: 'Tools & Others',
      description: 'Using modern tools and workflows to build, test and deploy better.',
      icon: FaWrench,
      color: 'orange'
    }
  ];

  const pipelineSteps = [
    { num: '01', title: 'Understand', desc: 'Understand the problem clearly and define the right solution.', icon: FaBullseye, color: 'blue' },
    { num: '02', title: 'Plan & Design', desc: 'Plan the structure and design clean, scalable architecture.', icon: FaEdit, color: 'green' },
    { num: '03', title: 'Develop', desc: 'Write clean, efficient code and build powerful features.', icon: FaCode, color: 'purple' },
    { num: '04', title: 'Test & Optimize', desc: 'Test thoroughly and optimize for performance and reliability.', icon: FaBug, color: 'pink' },
    { num: '05', title: 'Deploy', desc: 'Deploy the application and ensure a smooth user experience.', icon: FaRocket, color: 'orange' }
  ];

  const stats = [
    { metric: '2+', label: 'Years of Learning', sublabel: 'Started 2024', icon: FaCode, color: 'blue' },
    { metric: '15+', label: 'Projects', sublabel: 'Production Ready', icon: FaBriefcase, color: 'purple' },
    { metric: '200+', label: 'Hours of Coding', sublabel: 'And Counting', icon: FaRocket, color: 'green' },
    { metric: '10+', label: 'Technologies', sublabel: 'Learned', icon: FaTrophy, color: 'orange' }
  ];

  return (
    <section id="about" className="about-section" aria-label="About Me">
      <motion.div 
        className="about-max-width"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        
        {/* Header */}
        <motion.header variants={fadeUpVariant} className="text-center spacing-header">
          <div className="spacing-intro inline-block">
            <span className="section-pill">
              WHO AM I
            </span>
          </div>
          <h2 className="section-title spacing-intro">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="secondary-text max-w-3xl mx-auto text-lg md:text-xl">
            I'm a passionate MERN stack developer who loves turning ideas into powerful, scalable, and user-friendly web applications.
          </p>
        </motion.header>

        {/* Main Container - Journey & What I Do */}
        <motion.div variants={fadeUpVariant} className="glass-container depth-elevated p-8 md:p-12 spacing-journey">
          <div className="about-grid-main">
            
            {/* Left Column: Journey */}
            <article className="flex flex-col justify-center">
              <h3 className="secondary-title blue-accent mb-8">My Journey</h3>
              <div className="space-y-6 secondary-text text-lg mb-8">
                <p>
                  I enjoy building clean, efficient and scalable web applications that solve real-world problems.
                </p>
                <p>
                  I constantly explore new technologies and strive to write better code every day.
                </p>
              </div>

              <ul className="space-y-5">
                {[
                  'Clean, maintainable & scalable code',
                  'Modern UI with smooth interactions',
                  'RESTful APIs & database management',
                  'Performance optimized applications'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-4 group">
                    <div className="w-6 h-6 rounded-full bg-blue-light border-blue border flex items-center justify-center flex-shrink-0 group-hover:glow-blue transition-all duration-300">
                      <FaCheck className="text-blue text-xs" />
                    </div>
                    <span className="secondary-text group-hover:primary-text transition-colors duration-300">{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* Right Column: What I Do */}
            <aside>
              <h3 className="secondary-title purple-accent mb-8">What I Do</h3>
              <div className="about-grid-services">
                {services.map((service, index) => {
                  const Icon = service.icon;
                  return (
                    <article key={index} className={`service-card ${service.color}`}>
                      <div className={`service-card-icon-wrapper border-${service.color} bg-${service.color}-light border`}>
                        <Icon className={`service-card-icon text-${service.color}`} />
                      </div>
                      <h4 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-400 transition-colors">
                        {service.title}
                      </h4>
                      <p className="tertiary-text text-sm">
                        {service.description}
                      </p>
                    </article>
                  );
                })}
              </div>
            </aside>

          </div>
        </motion.div>

        {/* My Approach Pipeline */}
        <motion.div variants={fadeUpVariant} className="glass-container depth-elevated p-8 md:p-12 spacing-pipeline">
          <header className="flex justify-center mb-16">
            <h3 className="secondary-title">My Approach</h3>
          </header>

          <div className="relative">
            {/* Animated Connector Line */}
            <div className="pipeline-connector-container">
               <div className="pipeline-connector-glow"></div>
               <div className="pipeline-connector-arrow"></div>
            </div>

            <div className="about-grid-pipeline relative z-10">
              {pipelineSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <article key={index} className={`pipeline-step ${step.color}`}>
                    <div className="pipeline-circle">
                      <Icon className="pipeline-icon" />
                      <div className="pipeline-number">
                        {step.num}
                      </div>
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2">
                      {step.title}
                    </h4>
                    <p className="tertiary-text text-sm px-2">
                      {step.desc}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Statistics Section */}
        <motion.div variants={fadeUpVariant} className="glass-container depth-recessed p-6 lg:p-8 spacing-stats">
          <div className="about-grid-stats divide-x-0 lg:divide-x divide-white/10">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <article key={index} className="stat-card">
                  <div className={`stat-card-icon-wrapper bg-${stat.color}-light border-${stat.color} border`}>
                    <Icon className={`text-2xl text-${stat.color} drop-shadow-[0_0_8px_currentColor]`} />
                  </div>
                  <div>
                    <h4 className="stat-card-metric">
                      {stat.metric}
                    </h4>
                    <p className="stat-card-label">
                      {stat.label}
                    </p>
                    <p className="stat-card-sublabel">
                      {stat.sublabel}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}

export default About;
