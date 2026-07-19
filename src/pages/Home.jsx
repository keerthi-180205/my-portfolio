import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Download, FolderOpen, ArrowUpRight,
  Github, Linkedin, Mail, Twitter,
  Code2, GitFork, BookOpen, Award, Users, Cpu
} from 'lucide-react';
import { personalInfo, projects, contactInfo } from '../data/portfolioData';

/**
 * Home — Hero + Stats + Featured Projects
 * Two-column hero with circular profile image placeholder
 */
const Home = () => {
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const hasProjects = featured.length > 0;

  const socialLinks = [
    { icon: <Github size={20} />, url: contactInfo.github || personalInfo.socials?.github, label: 'GitHub' },
    { icon: <Linkedin size={20} />, url: contactInfo.linkedin || personalInfo.socials?.linkedin, label: 'LinkedIn' },
    { icon: <Mail size={20} />, url: contactInfo.email ? `mailto:${contactInfo.email}` : undefined, label: 'Email' },
    { icon: <Twitter size={20} />, url: contactInfo.twitter || personalInfo.socials?.twitter, label: 'X' },
  ];

  const stats = [
    { icon: <Code2 size={20} />, number: '—', label: 'Projects Built' },
    { icon: <GitFork size={20} />, number: '—', label: 'Contributions' },
    { icon: <BookOpen size={20} />, number: '—', label: 'Articles' },
    { icon: <Award size={20} />, number: '—', label: 'Certifications' },
    { icon: <Users size={20} />, number: '—', label: 'Collaborators' },
    { icon: <Cpu size={20} />, number: '—', label: 'Models Deployed' },
  ];

  return (
    <div className="container">
      {/* ===== Hero Section ===== */}
      <section style={s.hero}>
        {/* Left — Content */}
        <div style={s.heroLeft} className="animate-in">
          <h1 style={s.heroTitle}>
            Building AI products{'\n'}
            that solve{'\n'}
            <span style={s.heroTitleMuted}>real-world problems.</span>
          </h1>

          <div style={s.heroDivider} className="animate-in animate-in-delay-1" />

          <div className="animate-in animate-in-delay-2" style={s.heroMeta}>
            <p style={s.heroName}>Keerthi N</p>
            <p style={s.heroRole}>MLOps and ML System Design</p>
          </div>

          <p className="animate-in animate-in-delay-3" style={s.heroDesc}>
            Creating production-ready AI systems,<br />
            Machine Learning applications,<br />
            and intelligent software.
          </p>

          <div className="animate-in animate-in-delay-4" style={s.heroCta}>
            <Link to="/projects" className="btn btn-primary">
              Explore Projects <ArrowRight size={16} />
            </Link>
            <a
              href={personalInfo.socials?.resume || '#'}
              className="btn btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download size={16} /> Download Resume
            </a>
          </div>

          {/* Social Icons */}
          <div className="animate-in animate-in-delay-4" style={s.socials}>
            {socialLinks.map((s2, i) => (
              <a
                key={i}
                href={s2.url || '#'}
                target="_blank"
                rel="noopener noreferrer"
                style={s.socialIcon}
                aria-label={s2.label}
                title={s2.label}
              >
                {s2.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Right — Profile Image */}
        <div style={s.heroRight} className="animate-in animate-in-delay-2">
          <div style={s.profileWrapper}>
            {/* Subtle dotted background */}
            <div style={s.dottedBg} />
            {/* Green circular outline */}
            <div style={s.profileRing}>
              {personalInfo.image ? (
                <img src={personalInfo.image} alt={personalInfo.name || "Profile"} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <div style={s.profilePlaceholder}>
                  <span style={s.profileInitials}>KN</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Stats Section ===== */}
      <section style={s.statsSection} className="animate-in animate-in-delay-3">
        <div style={s.statsGrid}>
          {stats.map((stat, i) => (
            <div key={i} style={s.statCard} className="card">
              <div style={s.statIcon}>{stat.icon}</div>
              <p style={s.statNumber}>{stat.number}</p>
              <p style={s.statLabel}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Featured Projects ===== */}
      <section style={s.featuredSection}>
        <div style={s.sectionHeader} className="animate-in">
          <div>
            <p style={s.sectionLabel}>Featured Work</p>
            <h2 style={s.sectionTitle}>Selected Projects</h2>
          </div>
          <Link to="/projects" style={s.viewAll}>
            View All <ArrowRight size={14} />
          </Link>
        </div>

        {hasProjects ? (
          <div className="section-grid">
            {featured.map((project, i) => (
              <div key={i} className="card animate-in" style={{ animationDelay: `${i * 0.06}s`, opacity: 0 }}>
                {project.image ? (
                  <div style={{ ...s.projectImgPh, background: 'none', border: '1px solid var(--border)', overflow: 'hidden' }}>
                    <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                ) : (
                  <div style={s.projectImgPh}>
                    <FolderOpen size={32} style={{ color: 'var(--text-tertiary)' }} />
                  </div>
                )}
                <h3 style={s.cardTitle}>{project.title}</h3>
                <p style={s.cardDesc}>{project.description}</p>
                {project.technologies && (
                  <div style={s.tagRow}>
                    {project.technologies.map((t, j) => (
                      <span key={j} className="tag">{t}</span>
                    ))}
                  </div>
                )}
                <div style={s.cardFooter}>
                  {project.githubUrl && (
                    <a href={project.githubUrl.replace('.git', '')} target="_blank" rel="noopener noreferrer" style={{...s.projectLink, marginRight: '16px'}}>
                      <Github size={16} /> GitHub
                    </a>
                  )}
                  {project.liveUrl && project.liveUrl !== "https://github.com/" && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" style={s.projectLink}>
                      View Project <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="section-grid">
            {[1, 2, 3].map((n) => (
              <div key={n} className="card animate-in" style={{ ...s.phCard, animationDelay: `${n * 0.06}s`, opacity: 0 }}>
                {/* Image placeholder — 16:10 */}
                <div style={s.projectImgPh}>
                  <FolderOpen size={28} style={{ color: 'var(--text-tertiary)' }} />
                </div>
                <h3 style={s.phTitle}>Project Title Placeholder</h3>
                <div style={s.phLine1} />
                <div style={s.phLine2} />
                <div style={s.tagRow}>
                  <span className="tag">Python</span>
                  <span className="tag">PyTorch</span>
                  <span className="tag">Docker</span>
                </div>
                <div style={s.cardFooter}>
                  <span style={s.projectLinkPh}>View Project <ArrowUpRight size={14} /></span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

const s = {
  /* Hero */
  hero: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '96px',
    alignItems: 'flex-start',
    padding: '40px 0 80px',
  },
  heroLeft: { maxWidth: 580 },
  heroTitle: {
    fontFamily: 'var(--font-heading)',
    fontSize: '60px',
    fontWeight: 800,
    letterSpacing: '-0.04em',
    lineHeight: 1.08,
    color: 'var(--text-primary)',
    whiteSpace: 'pre-line',
  },
  heroTitleMuted: { color: 'var(--text-secondary)' },
  heroDivider: {
    width: 48,
    height: 3,
    background: 'var(--accent)',
    borderRadius: 2,
    margin: '32px 0',
  },
  heroMeta: { marginBottom: 16 },
  heroName: {
    fontFamily: 'var(--font-heading)',
    fontSize: 34,
    fontWeight: 700,
    color: 'var(--text-primary)',
    marginBottom: 4,
  },
  heroRole: {
    fontSize: 24,
    fontWeight: 600,
    color: 'var(--accent)',
  },
  heroDesc: {
    fontSize: 18,
    fontWeight: 400,
    color: 'var(--text-secondary)',
    lineHeight: 1.75,
    marginBottom: 32,
  },
  heroCta: {
    display: 'flex',
    gap: 12,
    flexWrap: 'wrap',
    marginBottom: 32,
  },
  socials: {
    display: 'flex',
    gap: 8,
  },
  socialIcon: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 42,
    height: 42,
    borderRadius: 12,
    color: 'var(--text-secondary)',
    border: '1px solid var(--border)',
    transition: 'all 0.2s ease',
  },

  /* Profile Image */
  heroRight: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingTop: '12px',
  },
  profileWrapper: {
    position: 'relative',
    width: 420,
    height: 420,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dottedBg: {
    position: 'absolute',
    inset: -24,
    backgroundImage: 'radial-gradient(circle, var(--border) 1.5px, transparent 1.5px)',
    backgroundSize: '24px 24px',
    borderRadius: '50%',
    opacity: 0.6,
  },
  profileRing: {
    width: 420,
    height: 420,
    borderRadius: '50%',
    border: '2px solid var(--accent)',
    backgroundColor: '#FFFCF8',
    position: 'relative',
    zIndex: 1,
    overflow: 'hidden',
  },
  profilePlaceholder: {
    width: '100%',
    height: '100%',
    borderRadius: '50%',
    background: 'transparent',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInitials: {
    fontFamily: 'var(--font-heading)',
    fontSize: 72,
    fontWeight: 800,
    color: 'var(--accent)',
    letterSpacing: '-0.02em',
    opacity: 0.4,
  },

  /* Stats */
  statsSection: {
    padding: '0 0 120px',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(6, 1fr)',
    gap: 16,
  },
  statCard: {
    textAlign: 'center',
    padding: 24,
  },
  statIcon: {
    color: 'var(--text-tertiary)',
    marginBottom: 12,
    display: 'flex',
    justifyContent: 'center',
  },
  statNumber: {
    fontFamily: 'var(--font-mono)',
    fontSize: 32,
    fontWeight: 700,
    color: 'var(--text-primary)',
    marginBottom: 4,
    letterSpacing: '-0.02em',
  },
  statLabel: {
    fontSize: 13,
    fontWeight: 500,
    color: 'var(--text-secondary)',
    letterSpacing: '0.01em',
  },

  /* Featured */
  featuredSection: {
    paddingBottom: 120,
    borderTop: '1px solid var(--border)',
    paddingTop: 80,
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 32,
    flexWrap: 'wrap',
    gap: 16,
  },
  sectionLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: 13,
    fontWeight: 600,
    color: 'var(--accent)',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    marginBottom: 4,
  },
  sectionTitle: {
    fontFamily: 'var(--font-heading)',
    fontSize: 28,
    fontWeight: 700,
    letterSpacing: '-0.025em',
    color: 'var(--text-primary)',
  },
  viewAll: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    fontSize: 14,
    fontWeight: 600,
    color: 'var(--accent)',
  },

  /* Project Cards */
  projectImgPh: {
    width: '100%',
    aspectRatio: '16 / 10',
    background: 'var(--bg-primary)',
    borderRadius: 12,
    marginBottom: 20,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px dashed var(--border)',
  },
  cardTitle: {
    fontFamily: 'var(--font-heading)',
    fontSize: 20,
    fontWeight: 700,
    color: 'var(--text-primary)',
    marginBottom: 8,
    letterSpacing: '-0.015em',
  },
  cardDesc: {
    fontSize: 15,
    color: 'var(--text-secondary)',
    lineHeight: 1.65,
    marginBottom: 16,
  },
  tagRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 16,
  },
  cardFooter: {
    marginTop: 'auto',
    paddingTop: 12,
    borderTop: '1px solid var(--border-light)',
  },
  projectLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    fontSize: 14,
    fontWeight: 600,
    color: 'var(--accent)',
  },
  projectLinkPh: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    fontSize: 14,
    color: 'var(--text-tertiary)',
    fontStyle: 'italic',
  },

  /* Placeholders */
  phCard: {
    borderStyle: 'dashed',
    borderColor: 'var(--border)',
    background: 'transparent',
    display: 'flex',
    flexDirection: 'column',
  },
  phTitle: {
    fontFamily: 'var(--font-heading)',
    fontSize: 20,
    fontWeight: 600,
    color: 'var(--text-tertiary)',
    marginBottom: 12,
  },
  phLine1: { height: 10, width: '90%', background: 'var(--border-light)', borderRadius: 4, marginBottom: 8 },
  phLine2: { height: 10, width: '68%', background: 'var(--border-light)', borderRadius: 4, marginBottom: 20 },
};

/* Responsive overrides via inline media-query styles aren't possible,
   so we add a <style> tag for the hero grid breakpoint */
const ResponsiveStyle = () => (
  <style>{`
    @media (max-width: 1024px) {
      .hero-grid-override {
        grid-template-columns: 1fr !important;
        gap: 48px !important;
        padding: 80px 0 64px !important;
      }
      .hero-profile-override {
        width: 300px !important;
        height: 300px !important;
      }
      .hero-ring-override {
        width: 300px !important;
        height: 300px !important;
      }
      .stats-grid-override {
        grid-template-columns: repeat(3, 1fr) !important;
      }
    }
    @media (max-width: 768px) {
      .hero-profile-override {
        width: 240px !important;
        height: 240px !important;
      }
      .hero-ring-override {
        width: 240px !important;
        height: 240px !important;
      }
      .stats-grid-override {
        grid-template-columns: repeat(2, 1fr) !important;
      }
    }
  `}</style>
);

/* Wrap the page with responsive overrides */
const HomeWrapper = () => (
  <>
    <ResponsiveStyle />
    <HomeContent />
  </>
);

/* Re-export Home with responsive class names applied */
const HomeContent = () => {
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const hasProjects = featured.length > 0;

  const socialLinks = [
    { icon: <Github size={20} />, url: contactInfo.github || personalInfo.socials?.github, label: 'GitHub' },
    { icon: <Linkedin size={20} />, url: contactInfo.linkedin || personalInfo.socials?.linkedin, label: 'LinkedIn' },
    { icon: <Mail size={20} />, url: contactInfo.email ? `mailto:${contactInfo.email}` : undefined, label: 'Email' },
    { icon: <Twitter size={20} />, url: contactInfo.twitter || personalInfo.socials?.twitter, label: 'X' },
  ];

  const stats = [
    { icon: <Code2 size={20} />, number: '—', label: 'Projects Built' },
    { icon: <GitFork size={20} />, number: '—', label: 'Contributions' },
    { icon: <BookOpen size={20} />, number: '—', label: 'Articles' },
    { icon: <Award size={20} />, number: '—', label: 'Certifications' },
    { icon: <Users size={20} />, number: '—', label: 'Collaborators' },
    { icon: <Cpu size={20} />, number: '—', label: 'Models Deployed' },
  ];

  return (
    <div className="container">
      {/* Hero */}
      <section className="hero-grid-override" style={s.hero}>
        <div style={s.heroLeft} className="animate-in">
          <h1 style={s.heroTitle}>
            Building AI products{'\n'}that solve{'\n'}<span style={s.heroTitleMuted}>real-world problems.</span>
          </h1>
          <div style={s.heroDivider} className="animate-in animate-in-delay-1" />
          <div className="animate-in animate-in-delay-2" style={s.heroMeta}>
            <p style={s.heroName}>Keerthi N</p>
            <p style={s.heroRole}>MLOps and ML System Design</p>
          </div>
          <p className="animate-in animate-in-delay-3" style={s.heroDesc}>
            Creating production-ready AI systems,<br />
            Machine Learning applications,<br />
            and intelligent software.
          </p>
          <div className="animate-in animate-in-delay-4" style={s.heroCta}>
            <Link to="/projects" className="btn btn-primary">
              Explore Projects <ArrowRight size={16} />
            </Link>
            <a href={personalInfo.socials?.resume || '#'} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
              <Download size={16} /> Download Resume
            </a>
          </div>
          <div className="animate-in animate-in-delay-4" style={s.socials}>
            {socialLinks.map((sl, i) => (
              <a key={i} href={sl.url || '#'} target="_blank" rel="noopener noreferrer"
                style={s.socialIcon} aria-label={sl.label} title={sl.label}>
                {sl.icon}
              </a>
            ))}
          </div>
        </div>

        <div style={s.heroRight} className="animate-in animate-in-delay-2">
          <div className="hero-profile-override" style={s.profileWrapper}>
            <div style={s.dottedBg} />
            <div className="hero-ring-override" style={s.profileRing}>
              {personalInfo.image ? (
                <img src={personalInfo.image} alt={personalInfo.name || "Profile"} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <div style={s.profilePlaceholder}>
                  <span style={s.profileInitials}>KN</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={s.statsSection} className="animate-in animate-in-delay-3">
        <div className="stats-grid-override" style={s.statsGrid}>
          {stats.map((stat, i) => (
            <div key={i} style={s.statCard} className="card">
              <div style={s.statIcon}>{stat.icon}</div>
              <p style={s.statNumber}>{stat.number}</p>
              <p style={s.statLabel}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section style={s.featuredSection}>
        <div style={s.sectionHeader} className="animate-in">
          <div>
            <p style={s.sectionLabel}>Featured Work</p>
            <h2 style={s.sectionTitle}>Selected Projects</h2>
          </div>
          <Link to="/projects" style={s.viewAll}>View All <ArrowRight size={14} /></Link>
        </div>

        {hasProjects ? (
          <div className="section-grid">
            {featured.map((project, i) => (
              <div key={i} className="card animate-in" style={{ animationDelay: `${i * 0.06}s`, opacity: 0, display: 'flex', flexDirection: 'column' }}>
                {project.image ? (
                  <div style={{ ...s.projectImgPh, background: 'none', border: '1px solid var(--border)', overflow: 'hidden' }}>
                    <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                ) : (
                  <div style={s.projectImgPh}><FolderOpen size={32} style={{ color: 'var(--text-tertiary)' }} /></div>
                )}
                <h3 style={s.cardTitle}>{project.title}</h3>
                <p style={s.cardDesc}>{project.description}</p>
                {project.technologies && (
                  <div style={s.tagRow}>{project.technologies.map((t, j) => <span key={j} className="tag">{t}</span>)}</div>
                )}
                <div style={s.cardFooter}>
                  {project.githubUrl && (
                    <a href={project.githubUrl.replace('.git', '')} target="_blank" rel="noopener noreferrer" style={{...s.projectLink, marginRight: '16px'}}>
                      <Github size={16} /> GitHub
                    </a>
                  )}
                  {project.liveUrl && project.liveUrl !== "https://github.com/" && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" style={s.projectLink}>
                      View Project <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="section-grid">
            {[1, 2, 3].map((n) => (
              <div key={n} className="card animate-in" style={{ ...s.phCard, animationDelay: `${n * 0.06}s`, opacity: 0 }}>
                <div style={s.projectImgPh}><FolderOpen size={28} style={{ color: 'var(--text-tertiary)' }} /></div>
                <h3 style={s.phTitle}>Project Title Placeholder</h3>
                <div style={s.phLine1} />
                <div style={s.phLine2} />
                <div style={s.tagRow}>
                  <span className="tag">Python</span>
                  <span className="tag">PyTorch</span>
                  <span className="tag">Docker</span>
                </div>
                <div style={s.cardFooter}>
                  <span style={s.projectLinkPh}>View Project <ArrowUpRight size={14} /></span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default HomeWrapper;
