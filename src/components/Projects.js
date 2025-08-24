import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaEye } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 2,
      title: 'Fruit Recognition & Nutritional Analysis',
      description: 'Machine learning model that identifies different types of fruits from images and provides detailed nutritional information about the recognized fruit items.',
      image: '🍎',
      category: 'ai',
      technologies: ['Python', 'Machine Learning', 'Computer Vision', 'Image Processing'],
      github: 'https://github.com/HaseebSiddique89/Fruit_Recognition_and_Nutritional_Analysis',
      live: '#',
      featured: true
    },
    {
      id: 3,
      title: 'VOXBOT - AI Chatbot',
      description: 'Flask-based chatbot using AIML, Neo4j, and AI techniques including spell checking, named entity recognition, and sentiment analysis. Stores user interactions and builds relationship graphs.',
      image: '🤖',
      category: 'ai',
      technologies: ['Flask', 'AIML', 'Neo4j', 'NLP', 'Sentiment Analysis'],
      github: 'https://github.com/HaseebSiddique89/VOXBOT',
      live: '#',
      featured: true
    },
    {
      id: 4,
      title: 'Sudoku Game',
      description: 'C++ console-based Sudoku game featuring Easy and Hard difficulty levels. Players can enjoy solving Sudoku puzzles directly in the terminal.',
      image: '🧩',
      category: 'programming',
      technologies: ['C++', 'Console Application', 'Game Logic', 'Algorithms'],
      github: 'https://github.com/HaseebSiddique89/Sudoku',
      live: '#',
      featured: false
    },
    {
      id: 5,
      title: 'Robo-Garden Smart Greenhouse',
      description: 'A smart greenhouse system using ESP32, DHT11, MQ135 and moisture level sensors. Integrated with a chatbot having Neo4j database and voice communication capabilities.',
      image: '🌱',
      category: 'iot',
      technologies: ['ESP32', 'IoT', 'Python', 'Neo4j', 'Sensors', 'Chatbot'],
      github: 'https://github.com/HaseebSiddique89/Robo-Garden',
      live: '#',
      featured: false
    },
    {
      id: 6,
      title: 'TrackBot - Smart Car',
      description: 'An IoT-powered three-wheeled smart car with obstacle detection, environment sensing, dead reckoning and NRF communication capabilities.',
      image: '🚗',
      category: 'iot',
      technologies: ['IoT', 'Python', 'Obstacle Detection', 'NRF Communication', 'Sensors'],
      github: 'https://github.com/HaseebSiddique89/TrackBot',
      live: '#',
      featured: false
    }
  ];

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'ai', label: 'AI & ML' },
    { id: 'programming', label: 'Programming' },
    { id: 'iot', label: 'IoT' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div className="projects" id="projects">
      <div className="section">
        <div className="section-content">
          <motion.div
            className="projects-header"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>My Projects</h1>
            <p className="projects-subtitle">
              A showcase of AI, machine learning, and innovative technology solutions
            </p>
          </motion.div>

          <motion.div
            className="project-filters"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {filters.map((filter) => (
              <button
                key={filter.id}
                className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </motion.div>

          <motion.div
            className="projects-grid"
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className={`project-card ${project.featured ? 'featured' : ''}`}
                layout
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                {project.featured && (
                  <div className="featured-badge">Featured</div>
                )}
                
                <div className="project-image">
                  <div className="project-emoji">{project.image}</div>
                </div>

                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  
                  <div className="project-technologies">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="tech-tag">{tech}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <FaGithub /> Code
                    </a>
                    {project.live !== '#' && (
                      <a 
                        href={project.live} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        <FaExternalLinkAlt /> Live Demo
                      </a>
                    )}
                    <button className="project-link">
                      <FaEye /> Details
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="projects-cta"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <h2>Interested in AI & Machine Learning Projects?</h2>
            <p>Let's discuss your next AI project and bring innovative solutions to life.</p>
            <button className="btn btn-primary">Get In Touch</button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
