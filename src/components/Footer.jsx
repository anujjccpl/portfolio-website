import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section fade-in">
            <div className="footer-logo">
              {/* Logo with logo.png */}
              <div className="footer-logo-container">
                <img 
                  src="/logo.png" 
                  alt="Anuj Solanki Logo" 
                  className="footer-logo-image"
                />
           
              </div>
            </div>
            <p className="footer-description">
              Creative Video Editor & Full Stack Developer specializing in 
              modern web development and professional video production.
            </p>
            <div className="footer-social">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon-link" title="GitHub">
                <span className="social-icon">🐙</span>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon-link" title="LinkedIn">
                <span className="social-icon">💼</span>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon-link" title="Instagram">
                <span className="social-icon">📷</span>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-icon-link" title="YouTube">
                <span className="social-icon">🎬</span>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon-link" title="Twitter">
                <span className="social-icon">🐦</span>
              </a>
            </div>
          </div>
          
          <div className="footer-section fade-in" style={{animationDelay: '0.2s'}}>
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li><a href="#about" className="footer-link">About Me</a></li>
              <li><a href="#skills" className="footer-link">My Skills</a></li>
              <li><a href="/portfolio" className="footer-link">Portfolio</a></li>
              <li><a href="/videos" className="footer-link">Video Gallery</a></li>
              <li><a href="#contact" className="footer-link">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-section fade-in" style={{animationDelay: '0.3s'}}>
            <h3 className="footer-title">Services</h3>
            <ul className="footer-links">
              <li><a href="#" className="footer-link">Video Editing</a></li>
              <li><a href="#" className="footer-link">Videography</a></li>
              <li><a href="#" className="footer-link">Web Development</a></li>
              <li><a href="#" className="footer-link">UI/UX Design</a></li>
              <li><a href="#" className="footer-link">Consultation</a></li>
            </ul>
          </div>
          
          <div className="footer-section fade-in" style={{animationDelay: '0.4s'}}>
            <h3 className="footer-title">Contact Info</h3>
            <ul className="footer-contact">
              <li className="contact-item">
                <span className="contact-icon">📧</span>
                <span>aanujx007@gmail.com</span>
              </li>
              <li className="contact-item">
                <span className="contact-icon">📱</span>
                <span>+91 9301992252</span>
              </li>
              <li className="contact-item">
                <span className="contact-icon">📍</span>
                <span>India</span>
              </li>
            </ul>
            
            <div className="newsletter">
              <h4 className="newsletter-title">Stay Updated</h4>
              <div className="newsletter-form">
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="newsletter-input"
                />
                <button className="newsletter-btn">
                  <span className="send-icon">✉️</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-copyright">
            © {currentYear} Anuj Solanki. All rights reserved.
          </div>
          
          <div className="footer-legal">
            <a href="#" className="legal-link">Privacy Policy</a>
            <a href="#" className="legal-link">Terms of Service</a>
            <a href="#" className="legal-link">Cookies</a>
          </div>
        </div>
        
        <div className="back-to-top" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          <div className="arrow-up">↑</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;