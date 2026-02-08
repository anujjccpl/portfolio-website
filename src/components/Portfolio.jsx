import { useState } from 'react';
import './Portfolio.css';

const Portfolio = () => {
  const [filter, setFilter] = useState('all');
  
  const projects = [
    { 
      id: 1, 
      title: 'E-Commerce Website', 
      category: 'web', 
      description: 'Full-featured online shopping platform with React and MongoDB',
      tags: ['React', 'MongoDB', 'Node.js', 'Redux']
    },
    { 
      id: 2, 
      title: 'Travel Documentary', 
      category: 'video', 
      description: '4K travel video edit with color grading and motion graphics',
      tags: ['Premiere Pro', 'After Effects', 'Color Grading']
    },
    { 
      id: 3, 
      title: 'Fitness App UI', 
      category: 'design', 
      description: 'Modern fitness tracking application design',
      tags: ['Figma', 'UI Design', 'Prototyping']
    },
    { 
      id: 4, 
      title: 'Wedding Cinematography', 
      category: 'video', 
      description: 'Full wedding video edit with cinematic effects',
      tags: ['Cinematography', 'Color Correction', 'Sound Design']
    },
    { 
      id: 5, 
      title: 'Task Manager', 
      category: 'web', 
      description: 'Productivity app with real-time updates',
      tags: ['React', 'Firebase', 'Tailwind']
    },
    { 
      id: 6, 
      title: 'Corporate Video', 
      category: 'video', 
      description: 'Company promotional video with animations',
      tags: ['Motion Graphics', 'Voice Over', 'Branding']
    },
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <section id="portfolio" className="section portfolio">
      <div className="container">
        <h2 className="section-title fade-in">My Portfolio</h2>
        
        <div className="portfolio-filters fade-in">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Projects
          </button>
          <button 
            className={`filter-btn ${filter === 'web' ? 'active' : ''}`}
            onClick={() => setFilter('web')}
          >
            Web Development
          </button>
          <button 
            className={`filter-btn ${filter === 'video' ? 'active' : ''}`}
            onClick={() => setFilter('video')}
          >
            Video Projects
          </button>
          <button 
            className={`filter-btn ${filter === 'design' ? 'active' : ''}`}
            onClick={() => setFilter('design')}
          >
            UI/UX Design
          </button>
        </div>
        
        <div className="portfolio-grid">
          {filteredProjects.map((project, index) => (
            <div 
              key={project.id} 
              className="portfolio-card fade-in"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="card-image">
                <div className="image-overlay"></div>
                <div className="project-number">0{project.id}</div>
              </div>
              
              <div className="card-content">
                <div className="project-category">
                  <span className={`category-badge ${project.category}`}>
                    {project.category === 'web' ? 'Web Dev' : 
                     project.category === 'video' ? 'Video Edit' : 'Design'}
                  </span>
                </div>
                
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>
                
                <button className="view-project-btn">
                  View Project
                  <span className="btn-arrow">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;