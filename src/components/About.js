import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaLightbulb, FaBrain, FaCode, FaRocket, FaStar, FaCogs, FaBookOpen } from 'react-icons/fa';
import './About.css';

const About = () => {
  const timelineData = [
    {
      year: '2025',
      title: 'Graduated from UMT',
      description: 'Graduated from University of Management and Technology, Lahore, Pakistan with focus on Computer Science and AI.',
      icon: <FaGraduationCap />
    },
    {
      year: '2024',
      title: 'Full-Fledged AI Developer',
      description: 'Became a complete AI developer with expertise in NLP, computer vision, and advanced machine learning systems.',
      icon: <FaBrain />
    },
    {
      year: '2023',
      title: 'Machine Learning & AI',
      description: 'Gripped up Machine Learning, Deep Learning, NLP, and Computer Vision technologies and frameworks.',
      icon: <FaLightbulb />
    },
    {
      year: '2022',
      title: 'Python Development',
      description: 'Started Python development journey and mastered databases, web frameworks, and software engineering.',
      icon: <FaCode />
    }
  ];

  const values = [
    {
      title: 'Innovation',
      description: 'Pushing the boundaries of AI and machine learning to create cutting-edge solutions.',
      icon: <FaRocket />
    },
    {
      title: 'Excellence',
      description: 'Writing clean, efficient code and building robust, scalable AI systems.',
      icon: <FaStar />
    },
    {
      title: 'Problem Solving',
      description: 'Approaching complex challenges with analytical thinking and creative solutions.',
      icon: <FaCogs />
    },
    {
      title: 'Continuous Learning',
      description: 'Staying updated with the latest AI trends, frameworks, and technologies.',
      icon: <FaBookOpen />
    }
  ];

  return (
    <div className="about" id="about">
      <div className="section">
        <div className="section-content">
          <motion.div
            className="about-header"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>About Me</h1>
            <p className="about-subtitle">
              AI Engineer & Python Developer passionate about artificial intelligence and innovative solutions
            </p>
          </motion.div>

          <div className="about-content">
            <motion.div
              className="about-story"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2>My Story</h2>
              <p>
                I'm Haseeb Siddique, an AI Engineer and Python Developer with a passion for artificial intelligence, 
                machine learning, and building innovative solutions. My journey in technology began in 2022 when 
                I first gripped up Python development and databases, setting the foundation for my AI career.
              </p>
              <p>
                In 2023, I expanded my expertise into Machine Learning, Deep Learning, NLP, and Computer Vision, 
                building a strong foundation in AI technologies. By 2024, I had become a full-fledged AI developer, 
                specializing in creating intelligent applications that make a real impact.
              </p>
              <p>
                I graduated in 2025 from University of Management and Technology, Lahore, Pakistan, with a focus 
                on Computer Science and AI. Based in Lahore, I'm constantly exploring new AI technologies and 
                contributing to the developer community, believing in the power of AI to transform industries 
                and improve people's lives through intelligent automation and data-driven insights.
              </p>
            </motion.div>

            <motion.div
              className="about-stats"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="stats-grid">
                <div className="stat-item">
                  <div className="stat-number">3+</div>
                  <div className="stat-label">Years Experience</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">12+</div>
                  <div className="stat-label">Projects Completed</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">10+</div>
                  <div className="stat-label">Technologies</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">100%</div>
                  <div className="stat-label">Client Satisfaction</div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="timeline-section"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h2>My Journey</h2>
            <div className="timeline">
              {timelineData.map((item, index) => (
                <motion.div
                  key={index}
                  className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 + index * 0.2 }}
                >
                  <div className="timeline-content">
                    <div className="timeline-icon">
                      {item.icon}
                    </div>
                    <div className="timeline-year">{item.year}</div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="values-section"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <h2>My Values</h2>
            <div className="values-grid">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  className="value-card"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.2 + index * 0.1 }}
                  whileHover={{ y: -10 }}
                >
                  <div className="value-icon">{value.icon}</div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
