import React from 'react';
import { Briefcase, Calendar, MapPin, Building2 } from 'lucide-react';
import { experience } from '../data/portfolioData';

/**
 * Experience — Vertical timeline with clean cards
 * Green accent dots · Sora headings · Mono date badges
 */
const Experience = () => {
  const hasExp = experience?.length > 0;

  return (
    <div className="container">
      <header className="page-header animate-in">
        <p className="page-label"><Briefcase size={14} /> Experience</p>
        <h1 className="page-title">Professional Journey</h1>
        <p className="page-subtitle">
          Career milestones, engineering roles, and the problems I've helped solve.
        </p>
      </header>

      <div style={st.timeline} className="animate-in animate-in-delay-1">
        {hasExp ? (
          experience.map((item, i) => (
            <div key={i} style={st.entry}>
              <div style={st.dotCol}>
                <div style={st.dot} />
                {i < experience.length - 1 && <div style={st.line} />}
              </div>
              <div className="card" style={st.card}>
                <div style={st.cardTop}>
                  <div>
                    <h3 style={st.role}>{item.role}</h3>
                    <div style={st.meta}>
                      <span style={st.metaItem}><Building2 size={14} /> {item.company}</span>
                      <span style={st.metaItem}><MapPin size={14} /> {item.location}</span>
                    </div>
                  </div>
                  <span style={st.period}><Calendar size={13} /> {item.period}</span>
                </div>
                {item.description && (
                  <ul style={st.bullets}>
                    {item.description.map((d, j) => <li key={j} style={st.bullet}>{d}</li>)}
                  </ul>
                )}
                {item.technologies && (
                  <div style={st.tags}>
                    {item.technologies.map((t, j) => <span key={j} className="tag">{t}</span>)}
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          [1, 2, 3].map((n) => (
            <div key={n} style={st.entry}>
              <div style={st.dotCol}>
                <div style={st.dotPh} />
                {n < 3 && <div style={st.linePh} />}
              </div>
              <div className="card" style={st.cardPh}>
                <div style={st.cardTop}>
                  <div>
                    <h3 style={st.rolePh}>Professional Role Title {n}</h3>
                    <div style={st.meta}>
                      <span style={st.metaItemPh}>Company Name</span>
                      <span style={st.metaItemPh}>City / Remote</span>
                    </div>
                  </div>
                  <span style={st.periodPh}><Calendar size={13} /> Start – End</span>
                </div>
                <ul style={st.bullets}>
                  <li style={st.bulletPh}>Key responsibility or achievement placeholder.</li>
                  <li style={st.bulletPh}>Quantified impact or engineering improvement.</li>
                </ul>
                <div style={st.tags}>
                  <span className="tag">Skill</span>
                  <span className="tag">Technology</span>
                </div>
                <p style={st.hint}>Configure in portfolioData.js</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const st = {
  timeline: { maxWidth: 840, paddingBottom: 120 },
  entry: { display: 'flex', gap: 24, position: 'relative' },
  dotCol: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    paddingTop: 28,
    flexShrink: 0,
    width: 20,
  },
  dot: {
    width: 12, height: 12, borderRadius: '50%',
    background: 'var(--bg-primary)', border: '3px solid var(--accent)',
    flexShrink: 0, zIndex: 1,
  },
  dotPh: {
    width: 12, height: 12, borderRadius: '50%',
    background: 'var(--bg-primary)', border: '2px dashed var(--text-tertiary)',
    flexShrink: 0, zIndex: 1,
  },
  line: { width: 2, flex: 1, background: 'var(--border)', marginTop: 4 },
  linePh: { width: 0, flex: 1, marginTop: 4, borderLeft: '2px dashed var(--border)' },
  card: { flex: 1, marginBottom: 20 },
  cardPh: {
    flex: 1, marginBottom: 20,
    borderStyle: 'dashed', borderColor: 'var(--border)', background: 'transparent',
  },
  cardTop: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
    flexWrap: 'wrap', gap: 12, marginBottom: 16,
  },
  role: {
    fontFamily: 'var(--font-heading)', fontSize: 20, fontWeight: 700,
    color: 'var(--text-primary)', marginBottom: 6, letterSpacing: '-0.015em',
  },
  rolePh: {
    fontFamily: 'var(--font-heading)', fontSize: 18, fontWeight: 600,
    color: 'var(--text-tertiary)', marginBottom: 6, fontStyle: 'italic',
  },
  meta: { display: 'flex', gap: 16, flexWrap: 'wrap' },
  metaItem: {
    display: 'inline-flex', alignItems: 'center', gap: 4,
    fontSize: 13, color: 'var(--text-secondary)',
  },
  metaItemPh: { fontSize: 13, color: 'var(--text-tertiary)' },
  period: {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 600,
    color: 'var(--accent)', padding: '4px 12px',
    background: 'var(--accent-light)', borderRadius: 'var(--radius-full)',
    whiteSpace: 'nowrap', flexShrink: 0,
  },
  periodPh: {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    fontFamily: 'var(--font-mono)', fontSize: 13,
    color: 'var(--text-tertiary)', padding: '4px 12px',
    border: '1px dashed var(--border)', borderRadius: 'var(--radius-full)',
    whiteSpace: 'nowrap', flexShrink: 0,
  },
  bullets: { listStyle: 'none', marginBottom: 16, paddingLeft: 0 },
  bullet: {
    position: 'relative', paddingLeft: 18,
    fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 8,
  },
  bulletPh: {
    position: 'relative', paddingLeft: 18,
    fontSize: 15, color: 'var(--text-tertiary)', lineHeight: 1.7, marginBottom: 8,
  },
  tags: { display: 'flex', flexWrap: 'wrap', gap: 6 },
  hint: {
    fontSize: 12, color: 'var(--text-tertiary)',
    fontStyle: 'italic', marginTop: 16, textAlign: 'right',
  },
};

export default Experience;
