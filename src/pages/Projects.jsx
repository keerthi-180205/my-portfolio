import React from 'react';
import { Github, ArrowUpRight, FolderOpen } from 'lucide-react';
import { projects } from '../data/portfolioData';

/**
 * Projects — Grid of project cards with 16:10 image placeholder
 */
const Projects = () => {
  const hasProjects = projects?.length > 0;

  return (
    <div className="container">
      <header className="page-header animate-in">
        <p className="page-label"><FolderOpen size={14} /> Projects</p>
        <h1 className="page-title">Things I've Built</h1>
        <p className="page-subtitle">
          Applications, research projects, and technical experiments across AI and software engineering.
        </p>
      </header>

      {hasProjects ? (
        <div className="section-grid">
          {projects.map((project, i) => (
            <div key={i} className="card animate-in" style={{ ...st.projectCard, animationDelay: `${i * 0.05}s`, opacity: 0 }}>
              {project.image ? (
                <img src={project.image} alt={project.title} style={st.projectImg} />
              ) : (
                <div style={st.imgPh}>
                  <FolderOpen size={28} style={{ color: 'var(--text-tertiary)' }} />
                </div>
              )}
              <h3 style={st.title}>{project.title}</h3>
              <p style={st.desc}>{project.description}</p>
              {project.technologies && (
                <div style={st.tags}>
                  {project.technologies.map((t, j) => <span key={j} className="tag">{t}</span>)}
                </div>
              )}
              <div style={st.footer}>
                <div style={st.links}>
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" style={st.iconLink} aria-label="Source code">
                      <Github size={17} />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" style={st.viewLink}>
                      View Project <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="section-grid">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="card animate-in" style={{ ...st.phCard, animationDelay: `${n * 0.05}s`, opacity: 0 }}>
              <div style={st.imgPh}>
                <FolderOpen size={24} style={{ color: 'var(--text-tertiary)' }} />
              </div>
              <h3 style={st.phTitle}>Project Title {n}</h3>
              <div style={st.line1} />
              <div style={st.line2} />
              <div style={st.tags}>
                <span className="tag">Python</span>
                <span className="tag">FastAPI</span>
                <span className="tag">Docker</span>
              </div>
              <div style={st.footer}>
                <span style={st.phLink}>View Project <ArrowUpRight size={14} /></span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const st = {
  projectCard: { display: 'flex', flexDirection: 'column' },
  projectImg: {
    width: '100%',
    aspectRatio: '16 / 10',
    objectFit: 'cover',
    borderRadius: 12,
    marginBottom: 20,
    border: '1px solid var(--border)',
  },
  imgPh: {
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
  title: {
    fontFamily: 'var(--font-heading)',
    fontSize: 20,
    fontWeight: 700,
    color: 'var(--text-primary)',
    marginBottom: 8,
    letterSpacing: '-0.015em',
  },
  desc: {
    fontSize: 15,
    color: 'var(--text-secondary)',
    lineHeight: 1.65,
    marginBottom: 16,
    flex: 1,
  },
  tags: { display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 },
  footer: {
    marginTop: 'auto',
    paddingTop: 12,
    borderTop: '1px solid var(--border-light)',
  },
  links: { display: 'flex', alignItems: 'center', gap: 12 },
  iconLink: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 34,
    height: 34,
    borderRadius: 8,
    color: 'var(--text-secondary)',
    border: '1px solid var(--border)',
    transition: 'all 0.15s ease',
  },
  viewLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    fontSize: 14,
    fontWeight: 600,
    color: 'var(--accent)',
  },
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
  line1: { height: 10, width: '92%', background: 'var(--border-light)', borderRadius: 4, marginBottom: 8, flex: 1 },
  line2: { height: 10, width: '72%', background: 'var(--border-light)', borderRadius: 4, marginBottom: 20 },
  phLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    fontSize: 14,
    color: 'var(--text-tertiary)',
    fontStyle: 'italic',
  },
};

export default Projects;
