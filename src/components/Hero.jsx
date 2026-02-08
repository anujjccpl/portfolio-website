import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <span className="badge-text">👋 Welcome to My Portfolio</span>
            </div>
            
            <h1 className="hero-title">
              Hi, I'm <span className="highlight">Anuj Solanki</span>
            </h1>
            
            <h2 className="hero-subtitle">
              Video Editor & Full Stack Developer
            </h2>
            
            <p className="hero-description">
              A 21-year-old creative professional specializing in video editing, 
              videography, and modern web development. I create engaging digital 
              experiences that tell stories and solve problems.
            </p>
            
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">20+</span>
                <span className="stat-label">Projects</span>
              </div>
              <div className="stat">
                <span className="stat-number">1.5</span>
                <span className="stat-label">Years Exp</span>
              </div>
              <div className="stat">
                <span className="stat-number">95%</span>
                <span className="stat-label">Satisfaction</span>
              </div>
            </div>
            
            <div className="hero-buttons">
              <a href="#contact" className="btn btn-primary">
                <span className="btn-icon">💼</span>
                Hire Me
              </a>
              {/* <a 
                href="https://drive.google.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-secondary"
              >
                <span className="btn-icon">📄</span>
                Download CV
              </a> */}
            </div>
          </div>
          
          <div className="hero-image-container">
            <div className="hero-image-wrapper">
              <div className="floating-element element-1"></div>
              <div className="floating-element element-2"></div>
              <div className="floating-element element-3"></div>
              
              <div className="profile-image-container">
                <div className="profile-image">
                  {/* Temporary placeholder - Replace with your photo */}
                  <div className="photo-placeholder">
                    {/* <div className="placeholder-initials">AS</div> */}
                    <img className='portfolio-img'  src="hero.png" alt="" />
                  </div>
                </div>
                <div className="image-frame"></div>
              </div>
              
              <div className="experience-badge">
                <span className="exp-number">1.5+</span>
                <span className="exp-text">Years Experience</span>
              </div>
              
              <div className="skill-badge web-badge">
                <span className="skill-icon">💻</span>
                <span>Web Dev</span>
              </div>
              
              <div className="skill-badge video-badge">
                <span className="skill-icon">🎬</span>
                <span>Video Editor</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;