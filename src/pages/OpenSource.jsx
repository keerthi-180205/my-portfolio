import React from 'react';
import { Code2 } from 'lucide-react';

const OpenSource = () => {
  return (
    <div className="container">
      <header className="page-header animate-in">
        <p className="page-label"><Code2 size={14} /> Open Source</p>
        <h1 className="page-title">Contributions</h1>
        <p className="page-subtitle">
          Libraries, tools, and community projects I've built or contributed to.
        </p>
      </header>

      <div style={st.comingSoonContainer} className="animate-in animate-in-delay-1">
        <h2 style={st.comingSoonText}>
          Coming Soon<span style={st.blink}>...!</span>
        </h2>
      </div>

      <style>
        {`
          @keyframes blink-animation {
            0% { opacity: 1; }
            50% { opacity: 0; }
            100% { opacity: 1; }
          }
        `}
      </style>
    </div>
  );
};

const st = {
  comingSoonContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '300px',
    background: 'var(--bg-secondary)',
    borderRadius: '16px',
    border: '1px dashed var(--border)',
    marginTop: '20px'
  },
  comingSoonText: {
    fontFamily: 'var(--font-heading)',
    fontSize: '48px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    letterSpacing: '-0.02em',
  },
  blink: {
    color: 'var(--accent)',
    animation: 'blink-animation 1s step-start infinite',
  }
};

export default OpenSource;
