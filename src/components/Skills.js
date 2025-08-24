import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaPython, FaGitAlt, FaBrain, FaEye, 
  FaRobot, FaCode, FaChartLine, FaHtml5, FaCss3Alt,
  FaAws
} from 'react-icons/fa';
import { 
  SiDjango, SiFlask, SiNeo4J, SiMongodb, SiTensorflow, SiPytorch,
  SiJavascript, SiTypescript, SiReact, SiAngular, SiVuedotjs,
  SiNodedotjs, SiExpress, SiPostgresql, SiMysql,
  SiRedis, SiDocker, SiKubernetes, SiGooglecloud,
  SiGithub, SiGitlab, SiBitbucket,
  SiWebpack, SiBabel, SiEslint,
  SiPrettier, SiJest, SiCypress, SiSelenium, SiPostman,
  SiInsomnia, SiFigma, SiAdobe, SiSketch, SiInvision
} from 'react-icons/si';
import { VscVscodeInsiders, VscAzure } from "react-icons/vsc";
import './Skills.css';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const technologies = [
    // AI & Machine Learning
    { name: 'Python', icon: <FaPython />, color: '#3776AB', category: 'ai' },
    { name: 'TensorFlow', icon: <SiTensorflow />, color: '#FF6F00', category: 'ai' },
    { name: 'PyTorch', icon: <SiPytorch />, color: '#EE4C2C', category: 'ai' },
    { name: 'Machine Learning', icon: <FaBrain />, color: '#FF6B6B', category: 'ai' },
    { name: 'NLP', icon: <FaEye />, color: '#4ECDC4', category: 'ai' },
    { name: 'Computer Vision', icon: <FaChartLine />, color: '#45B7D1', category: 'ai' },
    { name: 'ChatBot', icon: <FaRobot />, color: '#96CEB4', category: 'ai' },
    
    // Programming Languages
    { name: 'JavaScript', icon: <SiJavascript />, color: '#F7DF1E', category: 'programming' },
    { name: 'TypeScript', icon: <SiTypescript />, color: '#3178C6', category: 'programming' },
    { name: 'HTML5', icon: <FaHtml5 />, color: '#E34F26', category: 'programming' },
    { name: 'CSS3', icon: <FaCss3Alt />, color: '#1572B6', category: 'programming' },
    { name: 'C++', icon: <FaCode />, color: '#00599C', category: 'programming' },
    
    // Frameworks & Libraries
    { name: 'React', icon: <SiReact />, color: '#61DAFB', category: 'frameworks' },
    { name: 'Angular', icon: <SiAngular />, color: '#DD0031', category: 'frameworks' },
    { name: 'Vue.js', icon: <SiVuedotjs />, color: '#4FC08D', category: 'frameworks' },
    { name: 'Node.js', icon: <SiNodedotjs />, color: '#339933', category: 'frameworks' },
    { name: 'Express.js', icon: <SiExpress />, color: '#000000', category: 'frameworks' },
    { name: 'Django', icon: <SiDjango />, color: '#092E20', category: 'frameworks' },
    { name: 'Flask', icon: <SiFlask />, color: '#000000', category: 'frameworks' },
    
    // Databases
    { name: 'MongoDB', icon: <SiMongodb />, color: '#47A248', category: 'databases' },
    { name: 'PostgreSQL', icon: <SiPostgresql />, color: '#336791', category: 'databases' },
    { name: 'MySQL', icon: <SiMysql />, color: '#4479A1', category: 'databases' },
    { name: 'Redis', icon: <SiRedis />, color: '#DC382D', category: 'databases' },
    { name: 'Neo4j', icon: <SiNeo4J />, color: '#018BFF', category: 'databases' },
    
    // Tools & DevOps
    { name: 'Git', icon: <FaGitAlt />, color: '#F05032', category: 'tools' },
    { name: 'Docker', icon: <SiDocker />, color: '#2496ED', category: 'tools' },
    { name: 'Kubernetes', icon: <SiKubernetes />, color: '#326CE5', category: 'tools' },
    { name: 'AWS', icon: <FaAws />, color: '#FF9900', category: 'tools' },
    { name: 'Google Cloud', icon: <SiGooglecloud />, color: '#4285F4', category: 'tools' },
    { name: 'Azure', icon: <VscAzure />, color: '#0078D4', category: 'tools' },
    
    // Development Tools
    { name: 'VS Code', icon: <VscVscodeInsiders />, color: '#007ACC', category: 'devtools' },
    { name: 'GitHub', icon: <SiGithub />, color: '#181717', category: 'devtools' },
    { name: 'GitLab', icon: <SiGitlab />, color: '#FCA326', category: 'devtools' },
    { name: 'Bitbucket', icon: <SiBitbucket />, color: '#0052CC', category: 'devtools' },
    { name: 'Webpack', icon: <SiWebpack />, color: '#8DD6F9', category: 'devtools' },
    { name: 'Babel', icon: <SiBabel />, color: '#F9DC3E', category: 'devtools' },
    { name: 'ESLint', icon: <SiEslint />, color: '#4B32C3', category: 'devtools' },
    { name: 'Prettier', icon: <SiPrettier />, color: '#F7B93E', category: 'devtools' },
    { name: 'Jest', icon: <SiJest />, color: '#C21325', category: 'devtools' },
    { name: 'Cypress', icon: <SiCypress />, color: '#17202C', category: 'devtools' },
    { name: 'Selenium', icon: <SiSelenium />, color: '#43B02A', category: 'devtools' },
    { name: 'Postman', icon: <SiPostman />, color: '#FF6C37', category: 'devtools' },
    { name: 'Insomnia', icon: <SiInsomnia />, color: '#4000BF', category: 'devtools' },
    { name: 'Figma', icon: <SiFigma />, color: '#F24E1E', category: 'devtools' },
    { name: 'Adobe', icon: <SiAdobe />, color: '#FF0000', category: 'devtools' },
    { name: 'Sketch', icon: <SiSketch />, color: '#F7B500', category: 'devtools' },
    { name: 'InVision', icon: <SiInvision />, color: '#FF3366', category: 'devtools' }
  ];

  const categories = [
    { id: 'all', label: 'All Technologies' },
    { id: 'ai', label: 'AI & ML' },
    { id: 'programming', label: 'Programming' },
    { id: 'frameworks', label: 'Frameworks' },
    { id: 'databases', label: 'Databases' },
    { id: 'tools', label: 'Tools & DevOps' },
    { id: 'devtools', label: 'Development Tools' }
  ];

  return (
    <div className="skills" id="skills">
      <div className="section">
        <div className="section-content">
          <motion.div
            className="skills-header"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>Skills & Expertise</h1>
            <p className="skills-subtitle">
              Specialized in AI, machine learning, and Python development with modern technologies
            </p>
          </motion.div>

          <motion.div
            className="category-tabs"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {categories.map((category) => (
              <button
                key={category.id}
                className={`category-tab ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.label}
              </button>
            ))}
          </motion.div>

          <motion.div
            className="skills-content"
            key={activeCategory}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="technologies-grid">
              {technologies
                .filter(tech => activeCategory === 'all' || tech.category === activeCategory)
                .map((tech, index) => (
                  <motion.div
                    key={tech.name}
                    className="technology-card"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    whileHover={{ 
                      scale: 1.1, 
                      y: -5,
                      transition: { duration: 0.2 }
                    }}
                  >
                    <div 
                      className="technology-icon"
                      style={{ color: tech.color }}
                    >
                      {tech.icon}
                    </div>
                    <div className="technology-name">
                      {tech.name}
                    </div>
                  </motion.div>
                ))}
            </div>
          </motion.div>

          <motion.div
            className="skills-summary"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <h2>Technical Summary</h2>
            <div className="summary-grid">
              <div className="summary-item">
                <h3>AI & Machine Learning</h3>
                <p>Python, TensorFlow, PyTorch, NLP, Computer Vision, ChatBot Development</p>
              </div>
              <div className="summary-item">
                <h3>Programming Languages</h3>
                <p>Python, JavaScript, TypeScript, HTML5, CSS3, C++</p>
              </div>
              <div className="summary-item">
                <h3>Frameworks & Libraries</h3>
                <p>React, Angular, Vue.js, Node.js, Express.js, Django, Flask</p>
              </div>
              <div className="summary-item">
                <h3>Databases & Tools</h3>
                <p>MongoDB, PostgreSQL, MySQL, Redis, Neo4j, Git, Docker, AWS</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};



export default Skills;
