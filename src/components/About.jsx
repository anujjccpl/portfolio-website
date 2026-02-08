import './About.css';

const About = (
  
) => {


  
  return (
    <section id="about" className="section about">
      <div className="container">
        <h2 className="section-title fade-in">About Me</h2>
        
        <div className="about-content">
          <div className="about-text fade-in">
            <p className="about-intro">
              Hi! I'm <strong>Anuj Solanki</strong>, a 21-year-old creative professional 
              passionate about video editing, videography, and web development.
            </p>
            
            <div className="about-details">
              <div className="detail-item">
                <span className="detail-label">Name:</span>
                <span className="detail-value">Anuj Solanki</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Age:</span>
                <span className="detail-value">21 Years</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Email:</span>
                <span className="detail-value">aanujx007@gmail.com</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Phone:</span>
                <span className="detail-value">9301992252</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Location:</span>
                <span className="detail-value">India</span>
              </div>
            </div>
            
            <p className="about-description">
              With expertise in both creative and technical fields, I bring a unique 
              perspective to every project. Whether it's crafting compelling video 
              content or building responsive web applications, I strive for excellence 
              and attention to detail.
            </p>
          </div>
          
          <div className="about-stats fade-in" style={{animationDelay: '0.3s'}}>
            <div className="stat-card">
              <div className="stat-number" data-count="50">0</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat-card">
              <div className="stat-number" data-count="2">0</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-card">
              <div className="stat-number" data-count="100">0</div>
              <div className="stat-label">Happy Clients</div>
            </div>
            <div className="stat-card">
              <div className="stat-number" data-count="24">0</div>
              <div className="stat-label">Video Projects</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;