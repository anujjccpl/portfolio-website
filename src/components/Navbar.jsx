import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container">
        <div className="nav-content">
          {/* Logo with logo.png */}
          <Link to="/" className="logo">
            <div className="logo-container">
              <img 
                src="/logo.png" 
                alt="Anuj Solanki Logo" 
                className="logo-image"
              />
              <div className="logo-text-wrapper">
                
                
              </div>
            </div>
          </Link>
          
          {/* Navigation Links */}
          <div className="nav-links">
            <Link to="/" className="nav-link">Home</Link>
            
            <Link to="/portfolio" className="nav-link">Portfolio</Link>
            <Link to="/videos" className="nav-link">Videos</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
          </div>
          
          {/* Contact Button */}
          <a 
            href="mailto:aanujx007@gmail.com" 
            className="nav-contact-btn"
            title="Email Me"
          >
            <span className="email-icon">✉️</span>
            <span className="email-text">Hire Me</span>
          </a>
          
          {/* Mobile Menu Button */}
          <button className="menu-btn">
            <div className="menu-line"></div>
            <div className="menu-line"></div>
            <div className="menu-line"></div>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;