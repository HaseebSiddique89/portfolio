import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaCertificate, FaMedal, FaStar } from 'react-icons/fa';
import './Achievements.css';

const Achievements = () => {
  const achievements = [
    {
      id: 1,
      title: 'Best Developer Award',
      organization: 'Tech Conference 2023',
      year: '2023',
      description: 'Recognized for outstanding contributions to open-source projects and innovative solutions.',
      icon: <FaTrophy />,
      category: 'award'
    },
    {
      id: 2,
      title: 'AWS Certified Solutions Architect',
      organization: 'Amazon Web Services',
      year: '2023',
      description: 'Professional certification demonstrating expertise in designing distributed systems.',
      icon: <FaCertificate />,
      category: 'certification'
    },
    {
      id: 3,
      title: 'Employee of the Year',
      organization: 'TechCorp Solutions',
      year: '2022',
      description: 'Awarded for exceptional performance, leadership, and contributions to team success.',
      icon: <FaMedal />,
      category: 'recognition'
    },
    {
      id: 4,
      title: 'Google Developer Expert',
      organization: 'Google',
      year: '2022',
      description: 'Recognized as an expert in web technologies and developer advocacy.',
      icon: <FaStar />,
      category: 'expertise'
    },
    {
      id: 5,
      title: 'React Advanced Certification',
      organization: 'Meta',
      year: '2021',
      description: 'Advanced certification in React development and best practices.',
      icon: <FaCertificate />,
      category: 'certification'
    },
    {
      id: 6,
      title: 'Hackathon Winner',
      organization: 'DevFest 2021',
      year: '2021',
      description: 'First place in the annual developer hackathon for innovative project.',
      icon: <FaTrophy />,
      category: 'competition'
    }
  ];

  const categories = [
    { id: 'all', label: 'All', icon: '🏆' },
    { id: 'award', label: 'Awards', icon: '🏅' },
    { id: 'certification', label: 'Certifications', icon: '📜' },
    { id: 'recognition', label: 'Recognition', icon: '⭐' },
    { id: 'expertise', label: 'Expertise', icon: '🎯' },
    { id: 'competition', label: 'Competitions', icon: '🏁' }
  ];

  return (
    <div className="achievements">
      <div className="section">
        <div className="section-content">
          <motion.div
            className="achievements-header"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>Achievements & Recognition</h1>
            <p className="achievements-subtitle">
              Awards, certifications, and milestones that mark my professional journey
            </p>
          </motion.div>

          <motion.div
            className="achievements-grid"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                className="achievement-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="achievement-icon">
                  {achievement.icon}
                </div>
                <div className="achievement-content">
                  <h3>{achievement.title}</h3>
                  <p className="organization">{achievement.organization}</p>
                  <span className="year">{achievement.year}</span>
                  <p className="description">{achievement.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="achievements-summary"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <h2>Recognition Summary</h2>
            <div className="summary-stats">
              <div className="stat-item">
                <div className="stat-number">6</div>
                <div className="stat-label">Total Achievements</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">3</div>
                <div className="stat-label">Professional Certifications</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">2</div>
                <div className="stat-label">Awards Won</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">1</div>
                <div className="stat-label">Expert Recognition</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Achievements;
