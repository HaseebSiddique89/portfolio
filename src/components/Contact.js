import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaEnvelope, FaMapMarkerAlt, FaGithub, 
  FaLinkedin, FaPaperPlane 
} from 'react-icons/fa';
import { SiUpwork } from 'react-icons/si';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      title: 'Email',
      value: 'haseeb.siddique@example.com',
      link: 'mailto:haseeb.siddique@example.com'
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Location',
      value: 'Lahore, Pakistan',
      link: '#'
    }
  ];

  const socialLinks = [
    { 
      icon: <FaGithub />, 
      url: 'https://github.com/HaseebSiddique89', 
      label: 'GitHub' 
    },
    { 
      icon: <FaLinkedin />, 
      url: 'https://www.linkedin.com/in/haseeb-siddique-1b73b7229/', 
      label: 'LinkedIn' 
    },
    { 
      icon: <SiUpwork />, 
      url: 'https://www.upwork.com/freelancers/~01e886eb68ef8a0389', 
      label: 'Upwork' 
    }
  ];

  return (
    <div className="contact" id="contact">
      <div className="section">
        <div className="section-content">
          <motion.div
            className="contact-header"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>Get In Touch</h1>
            <p className="contact-subtitle">
              Let's discuss your next AI project or just say hello
            </p>
          </motion.div>

          <div className="contact-content">
            <motion.div
              className="contact-info"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2>Contact Information</h2>
              <p>Feel free to reach out through any of these channels. I'm always open to discussing new AI and machine learning opportunities and collaborations.</p>
              
              <div className="contact-details">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={index}
                    href={info.link}
                    className="contact-item"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    whileHover={{ x: 10 }}
                  >
                    <div className="contact-icon">
                      {info.icon}
                    </div>
                    <div className="contact-text">
                      <h3>{info.title}</h3>
                      <p>{info.value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>

              <div className="social-links">
                <h3>Connect With Me</h3>
                <div className="social-grid">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                      whileHover={{ scale: 1.1 }}
                      aria-label={social.label}
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              className="contact-form-container"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h2>Send a Message</h2>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <textarea
                    name="message"
                    placeholder="Your Message"
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                
                <motion.button
                  type="submit"
                  className="btn btn-primary submit-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaPaperPlane /> Send Message
                </motion.button>
              </form>
            </motion.div>
          </div>

          <motion.div
            className="contact-footer"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <p>I typically respond within 24 hours. Looking forward to discussing your AI and machine learning projects!</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
