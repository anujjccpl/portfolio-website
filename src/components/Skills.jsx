import { useState } from 'react';
import './Skills.css';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('video');

  const skillCategories = [
    {
      id: 'video',
      title: '🎬 Video Skills',
      icon: '🎬',
      shortDesc: 'Editing & Production',
      skills: [
        { name: 'Video Editing', level: 95, color: '#f59e0b' },
        { name: 'Videography', level: 90, color: '#fbbf24' },
        { name: 'Color Grading', level: 85, color: '#f59e0b' },
        { name: 'Motion Graphics', level: 80, color: '#fbbf24' },
        { name: 'Sound Design', level: 75, color: '#f59e0b' },
      ],
      tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Final Cut']
    },
    {
      id: 'coding',
      title: '💻 Coding Skills',
      icon: '💻',
      shortDesc: 'Web Development',
      skills: [
        { name: 'HTML/CSS', level: 98, color: '#f59e0b' },
        { name: 'JavaScript', level: 90, color: '#fbbf24' },
        { name: 'React', level: 88, color: '#f59e0b' },
        { name: 'MongoDB', level: 75, color: '#fbbf24' },
        { name: 'Node.js', level: 70, color: '#f59e0b' },
        { name: 'Redux', level: 80, color: '#fbbf24' },
      ],
      tools: ['React', 'MongoDB', 'Node.js', 'Express', 'Git']
    },
    {
      id: 'design',
      title: '🎨 Design Skills',
      icon: '🎨',
      shortDesc: 'UI/UX & Graphics',
      skills: [
        { name: 'UI/UX Design', level: 85, color: '#f59e0b' },
        { name: 'Responsive Design', level: 95, color: '#fbbf24' },
        { name: 'Graphic Design', level: 75, color: '#f59e0b' },
        { name: 'Prototyping', level: 80, color: '#fbbf24' },
      ],
      tools: ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator']
    }
  ];

  const activeCategoryData = skillCategories.find(cat => cat.id === activeCategory);

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        <p className="section-subtitle">
          Select a category to view detailed skills
        </p>
        
        <div className="skills-horizontal">
          {/* Category Selector Buttons */}
          <div className="category-selector">
            {skillCategories.map((category) => (
              <button
                key={category.id}
                className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                <span className="btn-icon">{category.icon}</span>
                <div className="btn-text">
                  <span className="btn-title">{category.title}</span>
                  <span className="btn-desc">{category.shortDesc}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Active Category Details */}
          <div className="category-details">
            <div className="details-header">
              <div className="details-icon">{activeCategoryData.icon}</div>
              <div>
                <h3 className="details-title">{activeCategoryData.title}</h3>
                <p className="details-count">
                  {activeCategoryData.skills.length} Skills
                </p>
              </div>
            </div>

            <div className="skills-progress">
              {activeCategoryData.skills.map((skill) => (
                <div key={skill.name} className="progress-item">
                  <div className="progress-header">
                    <span className="progress-name">{skill.name}</span>
                    <span className="progress-percent">{skill.level}%</span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{ 
                        width: `${skill.level}%`,
                        background: skill.color
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="tools-section">
              <h4 className="tools-title">Tools & Technologies</h4>
              <div className="tools-list">
                {activeCategoryData.tools.map((tool, index) => (
                  <span key={index} className="tool-tag">{tool}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;