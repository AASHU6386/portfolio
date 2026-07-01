import { useState } from 'react';

const contactInitial = { name: '', email: '', message: '' };

function App() {
  const [contact, setContact] = useState(contactInitial);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setContact((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus('Sending...');

    try {
      const response = await fetch('/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contact),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to send message');
      }

      setStatus(data.message);
      setContact(contactInitial);
    } catch (error) {
      setStatus(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="brand-row">
          <a className="brand" href="#hero">Aashu Tiwari</a>
          <nav className="nav-links">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#certificates">Certificates</a>
            <a href="#resume">Resume</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <section id="hero" className="hero-section">
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="section-label">Full-Stack Developer</span>
            <h1>Hi, I’m Aashu Tiwari.</h1>
            <p>Building modern web apps with Node.js, Express, React, and responsive design.</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#contact">Hire Me</a>
              <a className="btn btn-secondary" href="/resume.pdf" download>Download Resume PDF</a>
            </div>
          </div>
          <div className="hero-image-card">
            <img src="/assets/profile.jpg" alt="Aashu Tiwari" />
          </div>
        </div>
      </section>

      <section id="about" className="section container">
        <div className="section-heading">
          <span className="section-label">About Me</span>
          <h2>Professional Summary</h2>
        </div>
        <div className="about-grid">
          <div>
            <p>I create responsive websites and backend applications that work smoothly on desktop and mobile.</p>
            <p>I focus on clean UI, reliable APIs, and a user-friendly experience.</p>
          </div>
          <div className="about-cards">
            <div className="info-card">
              <strong>Location</strong>
              <span>Lucknow, India</span>
            </div>
            <div className="info-card">
              <strong>Email</strong>
              <span>tiwariaashu491@gmail.com</span>
            </div>
            <div className="info-card">
              <strong>Mobile</strong>
              <span>+91 6386752418</span>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="section section-alt container">
        <div className="section-heading">
          <span className="section-label">Projects</span>
          <h2>Recent Work</h2>
        </div>
        <div className="project-grid">
          <article className="project-card">
            <h3>Personal Portfolio</h3>
            <p>Responsive React frontend with contact API and download resume support.</p>
          </article>
          <article className="project-card">
            <h3>Certificate Showcase</h3>
            <p>Modern UI designed to highlight certificates and achievements with strong visual hierarchy.</p>
          </article>
          <article className="project-card">
            <h3>Full-Stack Web App</h3>
            <p>Node.js backend powering contact form and stored message API responses.</p>
          </article>
        </div>
      </section>

      <section id="certificates" className="section container">
        <div className="section-heading">
          <span className="section-label">Certificates</span>
          <h2>Recognized Skills</h2>
        </div>
        <div className="certificate-grid">
          <div className="certificate-card">
            <img className="certificate-image" src="/assets/certificate-1.jpg" alt="Certificate" />
            <strong>Full Stack Web Development</strong>
          </div>
          <div className="certificate-card">
            <img className="certificate-image" src="/assets/certificate-2.jpg" alt="Certificate" />
            <strong>Responsive Design</strong>
          </div>
          <div className="certificate-card">
            <img className="certificate-image" src="/assets/certificate-3.jpg" alt="Certificate" />
            <strong>Git & GitHub Workflow</strong>
          </div>
          <div className="certificate-card">
            <img className="certificate-image" src="/assets/certificate-4.jpg" alt="Certificate" />
            <strong>Backend Development</strong>
          </div>
        </div>
      </section>

      <section id="resume" className="section section-alt container">
        <div className="section-heading">
          <span className="section-label">Resume</span>
          <h2>Professional Background</h2>
        </div>
        <div className="resume-grid">
          <div className="resume-card">
            <h3>Summary</h3>
            <p>Motivated full-stack developer building responsive web apps with strong backend systems.</p>
          </div>
          <div className="resume-card">
            <h3>Skills</h3>
            <ul>
              <li>React, HTML, CSS, JavaScript</li>
              <li>Node.js, Express, REST APIs</li>
              <li>Mobile-first responsive design</li>
              <li>Git, GitHub, collaboration workflows</li>
            </ul>
          </div>
          <div className="resume-card">
            <h3>Experience</h3>
            <p>Built portfolio website with React frontend and Express backend API.</p>
          </div>
          <div className="resume-card">
            <h3>Certificates</h3>
            <p>Web Development, Responsive Design, Git & GitHub Workflow.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="section container">
        <div className="section-heading">
          <span className="section-label">Contact</span>
          <h2>Let’s Work Together</h2>
        </div>
        <div className="contact-grid">
          <div className="contact-info">
            <h3>Send a message</h3>
            <p>Use the form below to send your project details or questions.</p>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="name">Name</label>
            <input id="name" name="name" value={contact.name} onChange={handleChange} required />
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" value={contact.email} onChange={handleChange} required />
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" value={contact.message} onChange={handleChange} required />
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
            </button>
            {status && <p className="form-status">{status}</p>}
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <p>Built with React, Express, and modern frontend design.</p>
      </footer>
    </div>
  );
}

export default App;
