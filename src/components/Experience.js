import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaMapMarkerAlt, FaExternalLinkAlt, FaChalkboardTeacher, FaBriefcase } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      company: 'Neksogix',
      position: 'Python Developer',
      period: 'Aug 2025 - Present',
      location: 'Lahore, Pakistan',
      description: 'Currently working as a Python Developer at Neksogix, focusing on automation, AI solutions and products, and Python backends.',
      achievements: [
        'Developing automation solutions for business processes',
        'Building AI-powered products and applications',
        'Creating robust Python backend systems',
        'Working on cutting-edge AI technologies'
      ],
      technologies: ['Python', 'AI/ML', 'Automation', 'Backend Development', 'Machine Learning'],
      logo: '/neksogix.png',
      hasLogo: true
    },
    {
      company: 'Nexium',
      position: 'AI-Enhanced Web Development',
      period: 'July 2025 - August 2025',
      location: 'Lahore, Pakistan',
      description: 'Contributed to the development of AI-powered web applications using modern full-stack tools like Next.js, ShadCN, n8n, and PostgreSQL.',
      achievements: [
        'Developed AI-powered web applications',
        'Implemented modern full-stack solutions',
        'Integrated AI capabilities into web platforms',
        'Worked with cutting-edge development tools'
      ],
      technologies: ['Next.js', 'ShadCN', 'n8n', 'PostgreSQL', 'AI Integration'],
      logo: '/nexium.png',
      hasLogo: true
    },
    {
      company: 'University of Management and Technology',
      position: 'Peer Tutor',
      period: 'November 2024 - February 2025',
      location: 'Lahore, Pakistan',
      description: 'As a Peer Tutor, conducted online and on-campus classes, covering all concepts of Machine Learning and Deep Learning. Helped students grasp complex topics and enhance their understanding.',
      achievements: [
        'Conducted comprehensive ML/DL classes',
        'Mentored students in complex AI concepts',
        'Provided both online and on-campus support',
        'Enhanced student understanding of advanced topics'
      ],
      technologies: ['Machine Learning', 'Deep Learning', 'Teaching', 'Mentoring', 'AI Education'],
      logo: '/umt.png',
      hasLogo: true
    },
    {
      company: 'University of Management and Technology',
      position: 'Teaching Assistant',
      period: 'November 2024 - March 2025',
      location: 'Lahore, Pakistan',
      description: 'As a Teaching Assistant, evaluated and marked student assessments while also helping them clarify their doubts. Provided guidance on challenging topics to enhance their learning.',
      achievements: [
        'Evaluated and marked student assessments',
        'Provided academic guidance and support',
        'Helped students with challenging topics',
        'Contributed to educational excellence'
      ],
      technologies: ['Assessment', 'Academic Support', 'Student Guidance', 'Education'],
      logo: '/umt.png',
      hasLogo: true
    },
    {
      company: 'Google Developers Groups on Campus - UMT',
      position: 'Python Developer and AI Engineer',
      period: 'October 2024 - July 2025',
      location: 'Lahore, Pakistan',
      description: 'Worked as a Python Developer and AI Engineer under AI/ML team GDGoc-UMT. Conducted workshops and assisted students.',
      achievements: [
        'Led AI/ML initiatives for GDGoc-UMT',
        'Conducted technical workshops for students',
        'Developed Python-based AI solutions',
        'Mentored students in AI/ML technologies'
      ],
      technologies: ['Python', 'AI/ML', 'Workshop Leadership', 'Student Mentoring', 'Google Technologies'],
      logo: '/gdgoc.png',
      hasLogo: true
    },
    {
      company: 'Makkah Info Tech Solutions',
      position: 'Tech Consultant',
      period: 'July 2021 - November 2021',
      location: 'Lahore, Pakistan',
      description: 'Worked as a Tech Consultant at Makkah Info Tech Solutions, a computer and software store. My role involved assisting customers and promoting tech solutions.',
      achievements: [
        'Provided technical consultation to customers',
        'Promoted and sold tech solutions',
        'Assisted with computer and software needs',
        'Gained valuable customer service experience'
      ],
      technologies: ['Technical Consultation', 'Customer Service', 'Tech Sales', 'Software Support'],
      icon: FaBriefcase,
      hasLogo: false
    }
  ];

  return (
    <div className="experience">
      <div className="section">
        <div className="section-content">
          <motion.div
            className="experience-header"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>Professional Experience</h1>
            <p className="experience-subtitle">
              My journey through the tech industry, building solutions and growing as a developer
            </p>
          </motion.div>

          <div className="experience-timeline">
            {experiences.map((exp, index) => {
              const isLeft = index % 2 === 0;
              
              return (
                <motion.div
                  key={index}
                  className={`timeline-item ${isLeft ? 'left' : 'right'}`}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <div className="timeline-content">
                    <div className="timeline-icon">
                      {exp.hasLogo ? (
                        <img 
                          src={exp.logo} 
                          alt={`${exp.company} logo`}
                          className="company-logo-img"
                        />
                      ) : (
                        <exp.icon />
                      )}
                    </div>
                    
                    <div className="timeline-header">
                      <h3 className="company-name">{exp.company}</h3>
                      <h4 className="position">{exp.position}</h4>
                      <div className="experience-meta">
                        <span className="period">
                          <FaCalendarAlt /> {exp.period}
                        </span>
                        <span className="location">
                          <FaMapMarkerAlt /> {exp.location}
                        </span>
                      </div>
                    </div>

                    <p className="description">{exp.description}</p>
                    
                    <div className="achievements-section">
                      <h5>Key Achievements:</h5>
                      <ul className="achievements-list">
                        {exp.achievements.map((achievement, idx) => (
                          <li key={idx}>{achievement}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="technologies-section">
                      <h5>Technologies Used:</h5>
                      <div className="tech-tags">
                        {exp.technologies.map((tech, idx) => (
                          <span key={idx} className="tech-tag">{tech}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            className="experience-summary"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <h2>Career Highlights</h2>
            <div className="highlights-grid">
              <div className="highlight-item">
                <div className="highlight-number">4+</div>
                <div className="highlight-label">Years Experience</div>
              </div>
              <div className="highlight-item">
                <div className="highlight-number">6+</div>
                <div className="highlight-label">Roles & Positions</div>
              </div>
              <div className="highlight-item">
                <div className="highlight-number">AI/ML</div>
                <div className="highlight-label">Specialization</div>
              </div>
              <div className="highlight-item">
                <div className="highlight-number">Teaching</div>
                <div className="highlight-label">& Mentoring</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
