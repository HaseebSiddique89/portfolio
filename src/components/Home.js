import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiUpwork } from 'react-icons/si';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  
  const goToContact = () => {
    navigate('/contact');
  };

  return (
    <section className="home" id="home">
      {/* Particle Effects */}
      <div className="particles">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="container">
        <div className="hero-content">
          <motion.div
            className="hero-text"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="hero-title">
              <span className="highlight">Haseeb Siddique</span>
            </h1>
            <h2 className="hero-subtitle">AI Engineer & Python Developer</h2>
            <p className="hero-description">
              Passionate about artificial intelligence, machine learning, and building innovative solutions. 
              Specializing in NLP, computer vision, and chatbot development with expertise in Django, Flask, 
              and modern AI technologies.
            </p>
            <div className="hero-buttons">
              <motion.button
                className="btn btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={goToContact}
              >
                Contact Me
              </motion.button>
              <motion.button
                className="btn btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Download CV
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="profile-image-container">
              {/* Decorative Squares - Behind Profile Image */}
              <motion.div
                className="decorative-square decorative-square-1"
                initial={{ opacity: 0, scale: 0, rotate: -45 }}
                animate={{ opacity: 1, scale: 1, rotate: -12 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              />
              <motion.div
                className="decorative-square decorative-square-2"
                initial={{ opacity: 0, scale: 0, rotate: 45 }}
                animate={{ opacity: 1, scale: 1, rotate: 18 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              />
              <motion.div
                className="decorative-square decorative-square-3"
                initial={{ opacity: 0, scale: 0, rotate: 90 }}
                animate={{ opacity: 1, scale: 1, rotate: 45 }}
                transition={{ duration: 0.8, delay: 1.0 }}
              />
              <motion.div
                className="decorative-square decorative-square-4"
                initial={{ opacity: 0, scale: 0, rotate: -90 }}
                animate={{ opacity: 1, scale: 1, rotate: -25 }}
                transition={{ duration: 0.8, delay: 1.2 }}
              />
              
              <motion.div
                className="profile-image"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.4 }}
                whileHover={{ 
                  scale: 1.02,
                  transition: { duration: 0.4 }
                }}
              >
                <img
                  src="/profile.jpg"
                  alt="Haseeb Siddique - AI Engineer & Python Developer"
                  className="profile-pic"
                />
                <div className="profile-overlay">
                  <div className="profile-info">
                    <h3>Haseeb Siddique</h3>
                    <p>AI Engineer & Python Developer</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Social Links */}
        <div className="social-links">
          <motion.a
            href="https://github.com/HaseebSiddique89"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaGithub />
          </motion.a>
          <motion.a
            href="https://www.linkedin.com/in/haseeb-siddique-1b73b7229/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaLinkedin />
          </motion.a>
          <motion.a
            href="https://www.upwork.com/freelancers/~01e886eb68ef8a0389"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
          >
            <SiUpwork />
          </motion.a>
        </div>

        {/* Scroll Indicator */}
        <motion.button
          className="scroll-indicator"
          onClick={goToContact}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.9 }}
        >
          ↓
        </motion.button>
      </div>
    </section>
  );
};

export default Home;
