import React from 'react';
import { motion } from 'framer-motion';
import { FaFileAlt, FaExternalLinkAlt, FaCalendarAlt, FaUser } from 'react-icons/fa';
import './Publications.css';

const Publications = () => {
  const publications = [
    {
      id: 1,
      title: 'Modern Web Development Patterns',
      type: 'Technical Article',
      journal: 'Dev.to',
      year: '2023',
      description: 'A comprehensive guide to modern web development patterns and best practices for scalable applications.',
      link: '#',
      author: 'Your Name',
      featured: true
    },
    {
      id: 2,
      title: 'React Performance Optimization Techniques',
      type: 'Blog Post',
      journal: 'Medium',
      year: '2023',
      description: 'Deep dive into React performance optimization techniques and real-world implementation strategies.',
      link: '#',
      author: 'Your Name',
      featured: true
    },
    {
      id: 3,
      title: 'Microservices Architecture in Practice',
      type: 'Research Paper',
      journal: 'IEEE Software',
      year: '2022',
      description: 'Research on implementing microservices architecture in enterprise applications with case studies.',
      link: '#',
      author: 'Your Name et al.',
      featured: false
    },
    {
      id: 4,
      title: 'The Future of Frontend Development',
      type: 'Conference Paper',
      journal: 'WebDev Summit 2022',
      year: '2022',
      description: 'Presentation on emerging trends and technologies shaping the future of frontend development.',
      link: '#',
      author: 'Your Name',
      featured: false
    },
    {
      id: 5,
      title: 'Building Scalable APIs with Node.js',
      type: 'Tutorial',
      journal: 'Hashnode',
      year: '2022',
      description: 'Step-by-step tutorial on building scalable REST APIs using Node.js and Express.js.',
      link: '#',
      author: 'Your Name',
      featured: false
    },
    {
      id: 6,
      title: 'Database Design Principles',
      type: 'Technical Guide',
      journal: 'Personal Blog',
      year: '2021',
      description: 'Comprehensive guide to database design principles and optimization strategies.',
      link: '#',
      author: 'Your Name',
      featured: false
    }
  ];

  return (
    <div className="publications">
      <div className="section">
        <div className="section-content">
          <motion.div
            className="publications-header"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>Publications & Research</h1>
            <p className="publications-subtitle">
              Technical articles, research papers, and insights from my professional experience
            </p>
          </motion.div>

          <motion.div
            className="publications-grid"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {publications.map((pub, index) => (
              <motion.div
                key={pub.id}
                className={`publication-card ${pub.featured ? 'featured' : ''}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                {pub.featured && (
                  <div className="featured-badge">Featured</div>
                )}

                <div className="publication-header">
                  <div className="publication-type">{pub.type}</div>
                  <div className="publication-year">{pub.year}</div>
                </div>

                <h3 className="publication-title">{pub.title}</h3>
                <p className="publication-journal">{pub.journal}</p>
                <p className="publication-description">{pub.description}</p>

                <div className="publication-meta">
                  <span className="author">
                    <FaUser /> {pub.author}
                  </span>
                  <span className="date">
                    <FaCalendarAlt /> {pub.year}
                  </span>
                </div>

                <div className="publication-actions">
                  <a href={pub.link} className="btn btn-secondary">
                    <FaExternalLinkAlt /> Read Article
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="publications-summary"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <h2>Writing Statistics</h2>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-number">6</div>
                <div className="stat-label">Total Publications</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">10K+</div>
                <div className="stat-label">Total Views</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">500+</div>
                <div className="stat-label">Likes & Shares</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">3</div>
                <div className="stat-label">Featured Articles</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Publications;
