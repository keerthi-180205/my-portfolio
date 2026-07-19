import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Twitter, Mail, ArrowUp } from 'lucide-react';
import { personalInfo, contactInfo } from '../data/portfolioData';

/**
 * Footer — Multi-column layout
 * Columns: Profile · Quick Links · Resources · Contact
 * White background · Top border · Generous spacing
 */
const Footer = () => {
  const year = new Date().getFullYear();

  const socials = [
    { icon: <Github size={18} />, url: personalInfo.socials?.github, label: 'GitHub' },
    { icon: <Linkedin size={18} />, url: personalInfo.socials?.linkedin, label: 'LinkedIn' },
    { icon: <Twitter size={18} />, url: personalInfo.socials?.twitter, label: 'Twitter' },
    { icon: <Mail size={18} />, url: personalInfo.socials?.email, label: 'Email' },
  ].filter((s) => s.url);

  return (
    <footer className="footer">
      <div className="container">
        {/* Column Grid */}
        <div className="footer-grid">
          {/* Col 1 — Brand */}
          <div className="footer-brand-col">
            <div className="footer-brand-mark">KN</div>
            <p className="footer-brand-name">Keerthi N</p>
            <p className="footer-brand-desc">
              Machine Learning Engineer building production-ready AI systems and intelligent software.
            </p>
            <Link to="/contact" className="btn btn-primary" style={{ fontSize: 14, height: 42, padding: '0 20px' }}>
              Get in Touch
            </Link>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <p className="footer-col-title">Quick Links</p>
            <div className="footer-col-links">
              <Link to="/" className="footer-col-link">Home</Link>
              <Link to="/about" className="footer-col-link">About</Link>
              <Link to="/projects" className="footer-col-link">Projects</Link>
              <Link to="/experience" className="footer-col-link">Experience</Link>
            </div>
          </div>

          {/* Col 3 — Resources */}
          <div>
            <p className="footer-col-title">Resources</p>
            <div className="footer-col-links">
              <Link to="/open-source" className="footer-col-link">Open Source</Link>
              <Link to="/blog" className="footer-col-link">Blog</Link>
              <a href={personalInfo.socials?.resume || '#'} className="footer-col-link" target="_blank" rel="noopener noreferrer">Resume</a>
            </div>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <p className="footer-col-title">Contact</p>
            <div className="footer-col-links">
              {contactInfo.email && (
                <a href={`mailto:${contactInfo.email}`} className="footer-col-link">{contactInfo.email}</a>
              )}
              {contactInfo.location && (
                <span className="footer-col-link" style={{ cursor: 'default' }}>{contactInfo.location}</span>
              )}
              {!contactInfo.email && !contactInfo.location && (
                <>
                  <span className="footer-col-link" style={{ color: 'var(--text-tertiary)', fontStyle: 'italic' }}>email@domain.com</span>
                  <span className="footer-col-link" style={{ color: 'var(--text-tertiary)', fontStyle: 'italic' }}>City, Country</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <span className="footer-copy">&copy; {year} Keerthi N. All rights reserved.</span>
          <div className="footer-bottom-right">
            {socials.map((s, i) => (
              <a
                key={i}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-icon-link"
                aria-label={s.label}
              >
                {s.icon}
              </a>
            ))}
            <button
              className="scroll-top-btn"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
