import { useState } from 'react';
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
    alert('Message sent successfully!');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <h2 className="section-title fade-in">Get In Touch</h2>
        <p className="section-subtitle fade-in">
          Have a project in mind? Let's work together!
        </p>
        
        <div className="contact-content">
          <div className="contact-info fade-in">
            <div className="info-card">
              <div className="info-icon">✉️</div>
              <div className="info-content">
                <h3 className="info-title">Email</h3>
                <p className="info-text">aanujx007@gmail.com</p>
              </div>
            </div>
            
            <div className="info-card">
              <div className="info-icon">📱</div>
              <div className="info-content">
                <h3 className="info-title">Phone</h3>
                <p className="info-text">+91 9301992252</p>
              </div>
            </div>
            
            <div className="info-card">
              <div className="info-icon">📍</div>
              <div className="info-content">
                <h3 className="info-title">Location</h3>
                <p className="info-text">India</p>
              </div>
            </div>
            
            <div className="social-links">
              <a href="#" className="social-link">
                <span className="social-icon">🐦</span>
                <span className="social-text">Twitter</span>
              </a>
              <a href="#" className="social-link">
                <span className="social-icon">💼</span>
                <span className="social-text">LinkedIn</span>
              </a>
              <a href="#" className="social-link">
                <span className="social-icon">📷</span>
                <span className="social-text">Instagram</span>
              </a>
              <a href="#" className="social-link">
                <span className="social-icon">🎬</span>
                <span className="social-text">YouTube</span>
              </a>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="contact-form fade-in" style={{animationDelay: '0.3s'}}>
            <div className="form-group">
              <label htmlFor="name" className="form-label">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                placeholder="Your Name"
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-input"
                placeholder="your.email@example.com"
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="subject" className="form-label">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="form-input"
                placeholder="Project Inquiry"
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="form-textarea"
                placeholder="Tell me about your project..."
                rows="5"
                required
              ></textarea>
            </div>
            
            <button type="submit" className="submit-btn">
              Send Message
              <span className="submit-arrow">→</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;