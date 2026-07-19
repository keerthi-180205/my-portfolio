import React from 'react';
import { User, GraduationCap, Briefcase } from 'lucide-react';

const CodeProfile = () => {
  return (
    <div className="code-card">
      <div style={c.header}>
        <div style={c.macButtons}>
          <div style={{ ...c.macBtn, backgroundColor: '#FF5F56' }} />
          <div style={{ ...c.macBtn, backgroundColor: '#FFBD2E' }} />
          <div style={{ ...c.macBtn, backgroundColor: '#27C93F' }} />
        </div>
        <div style={c.title}>about_me.py</div>
        <div style={c.status}>
          <span style={c.statusDot} /> Active
        </div>
      </div>
      <div style={c.content}>
        <div style={c.line}>
          <span style={c.comment}>// ENGINEER PROFILE</span>
        </div>
        <div style={c.spacer} />

        <div style={c.line}>
          <span style={c.keyword}>Name</span>
          <br />
          <span style={c.string}>Keerthi N</span>
        </div>
        <div style={c.spacer} />

        <div style={c.line}>
          <span style={c.keyword}>Role</span>
          <br />
          <span style={c.string}>Junior MLOps Engineer</span>
        </div>
        <div style={c.spacer} />

        <div style={c.line}>
          <span style={c.keyword}>Specialization</span>
          <br />
          <span style={c.string}>ML System Design</span>
        </div>
        <div style={c.spacer} />

        <div style={c.line}>
          <span style={c.keyword}>Focus</span>
          <br />
          <span style={c.string}>• Machine Learning</span>
          <br />
          <span style={c.string}>• MLOps</span>
          <br />
          <span style={c.string}>• Model Deployment</span>
          <br />
          <span style={c.string}>• AI Infrastructure</span>
        </div>
        <div style={c.spacer} />

        <div style={c.line}>
          <span style={c.keyword}>Current Company</span>
          <br />
          <span style={c.string}>Artsy Technologies</span>
        </div>
        <div style={c.spacer} />

        <div style={c.line}>
          <span style={c.keyword}>Mission</span>
          <br />
          <span style={c.string}>Building scalable AI systems that solve</span>
          <br />
          <span style={c.string}>real-world problems.</span>
        </div>
        <div style={c.spacer} />

        <div style={c.line}>
          <span style={c.keyword}>Approach</span>
          <br />
          <span style={c.string}>I enjoy designing end-to-end machine learning</span>
          <br />
          <span style={c.string}>systems, from data pipelines and training</span>
          <br />
          <span style={c.string}>to deployment, monitoring and automation.</span>
        </div>
        <div style={c.spacer} />

        <div style={c.line}>
          <span style={c.keyword}>Status</span>
          <br />
          <span style={c.string}>Open to Machine Learning and MLOps opportunities.</span>
          <span style={c.cursor}>|</span>
        </div>
      </div>

      <style>{`
        .code-card {
          background: #FFFCF8;
          border: 1px solid #E7E5E4;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,.05);
          transition: transform 300ms ease, box-shadow 300ms ease;
          position: relative;
          height: 100%;
          display: flex;
          flex-direction: column;
        }
        .code-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 40px rgba(0,0,0,.08);
        }
        @keyframes codeBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </div>
  );
};

const c = {
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 20px',
    height: 48,
    borderBottom: '1px solid #E7E5E4',
    backgroundColor: '#F8F6F2',
    flexShrink: 0,
  },
  macButtons: {
    display: 'flex',
    gap: 8,
    width: 60,
  },
  macBtn: {
    width: 12,
    height: 12,
    borderRadius: '50%',
  },
  title: {
    fontFamily: 'var(--font-mono)',
    fontSize: 15,
    color: '#6B7280',
    fontWeight: 500,
  },
  status: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    fontFamily: 'var(--font-mono)',
    fontSize: 13,
    color: '#6B7280',
    width: 60,
    justifyContent: 'flex-end',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: '50%',
    backgroundColor: '#166D4B',
  },
  content: {
    padding: '32px',
    fontFamily: 'var(--font-mono)',
    fontSize: '17px',
    lineHeight: '2',
    color: '#1A1A1A',
    overflowX: 'auto',
    whiteSpace: 'pre-wrap',
    flex: 1,
  },
  line: {
    display: 'block',
  },
  spacer: {
    height: 16,
  },
  comment: { color: '#94A3B8' },
  keyword: { color: '#166D4B', fontWeight: 600 },
  string: { color: '#1A1A1A' }, /* Default text as requested for these values */
  cursor: {
    color: '#166D4B',
    marginLeft: '4px',
    animation: 'codeBlink 700ms step-end infinite',
  }
};

const About = () => {
  const mySkills = [
    { cat: 'Programming', items: ['Python', 'Java', 'SQL'] },
    { cat: 'Machine Learning', items: ['Scikit-learn', 'TensorFlow', 'PyTorch'] },
    { cat: 'MLOps', items: ['Docker', 'Git', 'GitHub Actions', 'Linux'] },
    { cat: 'Backend', items: ['Flask', 'FastAPI'] },
    { cat: 'Cloud', items: ['AWS (Learning)'] },
    { cat: 'Database', items: ['PostgreSQL', 'MySQL'] },
  ];

  return (
    <div className="container">
      <header className="about-header animate-in">
        <p className="about-label">ABOUT</p>
        <h1 className="about-title">Background & Skills</h1>
        <p className="about-subtitle">
          My professional background, technical competencies, industry experience and educational journey.
        </p>
      </header>

      {/* Two-column layout */}
      <div style={st.grid} className="animate-in animate-in-delay-1 about-grid-responsive">
        {/* Bio Code Profile */}
        <div style={st.bioCard}>
          <CodeProfile />
        </div>

        {/* Right column */}
        <div style={st.rightCol}>
          {/* Education */}
          <div className="card" style={st.rightCard}>
            <h3 style={st.cardTitle}>
              <GraduationCap size={18} style={{ color: 'var(--accent)' }} /> Education
            </h3>
            <div style={st.timeline}>
              <div style={st.timelineItem}>
                <div style={st.timelineDot} />
                <div style={st.timelineContent}>
                  <p style={st.degree}>Bachelor of Engineering</p>
                  <p style={st.subdegree}>Computer Science Engineering</p>
                  <p style={st.inst}>Maharaja Institute of Technology</p>
                  <p style={st.location}>Mysore, Karnataka</p>
                  <p style={st.period}>Sep 2023 — May 2027</p>
                </div>
              </div>
              <div style={st.timelineItem}>
                <div style={st.timelineDot} />
                <div style={st.timelineContent}>
                  <p style={st.degree}>Pre-University</p>
                  <p style={st.subdegree}>Science (PCMB)</p>
                  <p style={st.inst}>Vidyavaridhi Independent PU College</p>
                  <p style={st.location}>Tumkur, Karnataka</p>
                  <p style={st.period}>Sep 2021 — May 2023</p>
                  <p style={st.percentage}>Percentage: 89.4%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className="card" style={st.rightCard}>
            <h3 style={st.cardTitle}>
              <Briefcase size={18} style={{ color: 'var(--accent)' }} /> Experience
            </h3>
            <div style={st.timeline}>
              <div style={st.timelineItem}>
                <div style={st.timelineDot} />
                <div style={st.timelineContent}>
                  <p style={st.degree}>Junior MLOps Intern</p>
                  <p style={st.inst}>Artsy Technologies</p>
                  <p style={st.period}>Present</p>
                  <p style={st.desc}>
                    Working on Machine Learning, AI applications and deployment workflows
                    while gaining hands-on industry experience in software engineering and MLOps practices.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skills */}
      <section style={st.skillsSection} className="animate-in animate-in-delay-2">
        <h2 style={st.skillsHeading}>Technical Skills</h2>
        <div style={st.skillsGrid}>
          {mySkills.map((group, i) => (
            <div key={i} className="card">
              <h4 style={st.skillCat}>{group.cat}</h4>
              <div style={st.tagRow}>
                {group.items.map((s, j) => (
                  <span key={j} className="skill-pill">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        .about-header {
          padding: 40px 0 64px;
        }
        .about-label {
          font-family: var(--font-body);
          font-size: 14px;
          font-weight: 600;
          color: #166D4B;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          margin-bottom: 16px;
        }
        .about-title {
          font-family: var(--font-heading);
          font-size: 60px;
          font-weight: 800;
          color: #1A1A1A;
          margin-bottom: 24px;
          line-height: 1.1;
          letter-spacing: -0.03em;
        }
        .about-subtitle {
          font-family: var(--font-body);
          font-size: 20px;
          color: #6B7280;
          line-height: 1.7;
          max-width: 620px;
          font-weight: 400;
        }
        
        .skill-pill {
          display: inline-flex;
          align-items: center;
          font-family: var(--font-mono);
          font-size: 13px;
          font-weight: 500;
          padding: 6px 14px;
          border-radius: 999px;
          background: #FAF9F6;
          color: #6B7280;
          border: 1px solid #E7E5E4;
          transition: all 0.2s ease;
        }
        .skill-pill:hover {
          background: #E8F3EC;
          border-color: #166D4B;
          color: #166D4B;
        }

        @media (max-width: 1024px) {
          .about-grid-responsive { grid-template-columns: 1fr !important; }
          .about-title { font-size: 48px; }
          .about-subtitle { font-size: 18px; }
        }
        @media (max-width: 768px) {
          .about-title { font-size: 40px; }
          .about-header { padding: 24px 0 40px; }
        }
      `}</style>
    </div>
  );
};

const st = {
  grid: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 0.8fr',
    gap: 32,
    marginBottom: 80,
    alignItems: 'stretch',
  },
  bioCard: { 
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
  },
  rightCol: { 
    display: 'flex', 
    flexDirection: 'column', 
    gap: 24,
    height: '100%',
  },
  rightCard: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  cardTitle: {
    fontFamily: 'var(--font-heading)',
    fontSize: 18,
    fontWeight: 700,
    color: 'var(--text-primary)',
    marginBottom: 24,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    paddingBottom: 16,
    borderBottom: '1px solid var(--border-light)',
    letterSpacing: '-0.015em',
  },
  timeline: {
    display: 'flex',
    flexDirection: 'column',
    gap: 28,
    paddingLeft: 20,
    borderLeft: '2px solid var(--border)',
  },
  timelineItem: {
    position: 'relative',
    display: 'flex',
    gap: 16,
    alignItems: 'flex-start',
  },
  timelineDot: {
    position: 'absolute',
    left: -27,
    top: 4,
    width: 12,
    height: 12,
    borderRadius: '50%',
    background: 'var(--bg-card)',
    border: '3px solid var(--accent)',
  },
  timelineContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  degree: {
    fontFamily: 'var(--font-heading)',
    fontSize: 17,
    fontWeight: 700,
    color: 'var(--text-primary)',
    lineHeight: 1.3,
  },
  subdegree: {
    fontSize: 15,
    fontWeight: 500,
    color: 'var(--text-primary)',
  },
  inst: { 
    fontSize: 15, 
    color: 'var(--text-secondary)',
    fontWeight: 500,
  },
  location: {
    fontSize: 14,
    color: 'var(--text-tertiary)',
  },
  period: {
    fontSize: 14,
    fontFamily: 'var(--font-mono)',
    color: 'var(--accent)',
    fontWeight: 600,
    marginTop: 4,
  },
  percentage: {
    fontSize: 13,
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-secondary)',
    marginTop: 4,
    padding: '4px 10px',
    backgroundColor: 'var(--accent-light)',
    borderRadius: '12px',
    alignSelf: 'flex-start',
    fontWeight: 500,
  },
  desc: {
    fontSize: 15,
    color: 'var(--text-secondary)',
    lineHeight: 1.6,
    marginTop: 8,
  },
  skillsSection: { paddingBottom: 120 },
  skillsHeading: {
    fontFamily: 'var(--font-heading)',
    fontSize: 32,
    fontWeight: 700,
    color: 'var(--text-primary)',
    marginBottom: 32,
    letterSpacing: '-0.025em',
  },
  skillsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: 24,
  },
  skillCat: {
    fontFamily: 'var(--font-heading)',
    fontSize: 17,
    fontWeight: 700,
    color: 'var(--text-primary)',
    marginBottom: 20,
    paddingBottom: 12,
    borderBottom: '1px solid var(--border-light)',
  },
  tagRow: { display: 'flex', flexWrap: 'wrap', gap: 10 },
};

export default About;
