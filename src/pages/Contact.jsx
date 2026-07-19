import React, { useState } from 'react';
import { Mail, MapPin, Send, Github, Linkedin, Twitter, Check, MessageSquare } from 'lucide-react';
import { contactInfo } from '../data/portfolioData';

/**
 * Contact — Clean form + direct contact channels
 * Green accent · Sora headings · Generous spacing
 */
const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSent(false), 5000);
    }, 1200);
  };

  const hasDetails = contactInfo.email || contactInfo.location;

  return (
    <div className="container">
      <header className="page-header animate-in">
        <p className="page-label"><MessageSquare size={14} /> Contact</p>
        <h1 className="page-title">Get in Touch</h1>
        <p className="page-subtitle">
          Have a project in mind or want to collaborate? Send me a message.
        </p>
      </header>

      <div className="contact-layout-responsive animate-in animate-in-delay-1" style={st.layout}>
        {/* Form */}
        <div className="card" style={st.formCard}>
          <h3 style={st.cardHeading}>Send a Message</h3>
          {sent ? (
            <div style={st.success}>
              <div style={st.successIcon}><Check size={20} /></div>
              <h4 style={st.successTitle}>Message Sent</h4>
              <p style={st.successDesc}>Thank you for reaching out. I'll get back to you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={st.form}>
              <div style={st.row}>
                <div style={st.field}>
                  <label htmlFor="contact-name" style={st.label}>Name</label>
                  <input id="contact-name" type="text" name="name" value={form.name}
                    onChange={handleChange} required placeholder="Your name" style={st.input} />
                </div>
                <div style={st.field}>
                  <label htmlFor="contact-email" style={st.label}>Email</label>
                  <input id="contact-email" type="email" name="email" value={form.email}
                    onChange={handleChange} required placeholder="you@example.com" style={st.input} />
                </div>
              </div>
              <div style={st.field}>
                <label htmlFor="contact-subject" style={st.label}>Subject</label>
                <input id="contact-subject" type="text" name="subject" value={form.subject}
                  onChange={handleChange} required placeholder="What is this regarding?" style={st.input} />
              </div>
              <div style={st.field}>
                <label htmlFor="contact-message" style={st.label}>Message</label>
                <textarea id="contact-message" name="message" value={form.message}
                  onChange={handleChange} required rows={5} placeholder="Your message..."
                  style={{ ...st.input, resize: 'vertical', minHeight: 120 }} />
              </div>
              <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }} disabled={sending}>
                {sending ? 'Sending...' : <><Send size={15} /> Send Message</>}
              </button>
            </form>
          )}
        </div>

        {/* Sidebar */}
        <div className="card" style={st.sidebar}>
          <h3 style={st.cardHeading}>Direct Contact</h3>
          {hasDetails ? (
              <div style={st.detailsList}>
                {contactInfo.email && (
                  <a href={`mailto:${contactInfo.email}`} style={st.detailItem}>
                    <div style={st.detailIcon}><Mail size={17} /></div>
                    <div>
                      <p style={st.detailLabel}>Email</p>
                      <p style={st.detailValue}>{contactInfo.email}</p>
                    </div>
                  </a>
                )}
                {contactInfo.location && (
                  <div style={st.detailItem}>
                    <div style={st.detailIcon}><MapPin size={17} /></div>
                    <div>
                      <p style={st.detailLabel}>Location</p>
                      <p style={st.detailValue}>{contactInfo.location}</p>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div style={st.detailsList}>
                <div style={st.detailItemPh}>
                  <div style={st.detailIconPh}><Mail size={17} /></div>
                  <div>
                    <p style={st.detailLabel}>Email</p>
                    <p style={st.detailValuePh}>email@domain.com</p>
                  </div>
                </div>
                <div style={st.detailItemPh}>
                  <div style={st.detailIconPh}><MapPin size={17} /></div>
                  <div>
                    <p style={st.detailLabel}>Location</p>
                    <p style={st.detailValuePh}>City, Country</p>
                  </div>
                </div>
                <div style={st.guide}>
                  Configure in <code style={st.code}>portfolioData.js</code>
                </div>
              </div>
            )}

            <div style={st.socialSection}>
              <p style={st.socialLabel}>Elsewhere</p>
              <div style={st.socialGrid}>
                {[
                  { icon: <Linkedin size={18} />, url: contactInfo.linkedin, name: 'LinkedIn' },
                  { icon: <Github size={18} />, url: contactInfo.github, name: 'GitHub' },
                  { icon: <Twitter size={18} />, url: contactInfo.twitter, name: 'X' },
                ].map((s, i) =>
                  s.url ? (
                    <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" style={st.socialBtn}>
                      {s.icon} {s.name}
                    </a>
                  ) : (
                    <span key={i} style={st.socialBtnPh}>{s.icon} {s.name}</span>
                  )
                )}
              </div>
            </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .contact-layout-responsive { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 768px) {
          .contact-row-responsive { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

const st = {
  layout: {
    display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, paddingBottom: 120, alignItems: 'stretch'
  },
  formCard: { width: '100%', height: '100%' },
  sidebar: { display: 'flex', flexDirection: 'column', width: '100%', height: '100%' },
  cardHeading: {
    fontFamily: 'var(--font-heading)', fontSize: 18, fontWeight: 700,
    color: 'var(--text-primary)', marginBottom: 24, paddingBottom: 12,
    borderBottom: '1px solid var(--border-light)', letterSpacing: '-0.01em',
  },
  form: { display: 'flex', flexDirection: 'column', gap: 20 },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 },
  field: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: { fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' },
  input: {
    fontFamily: 'var(--font-body)', fontSize: 15, padding: '12px 14px',
    borderRadius: 12, border: '1px solid var(--border)', background: 'var(--bg-primary)',
    color: 'var(--text-primary)', transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
    outline: 'none', width: '100%',
  },
  success: {
    textAlign: 'center', padding: '48px 16px',
    display: 'flex', flexDirection: 'column', alignItems: 'center',
  },
  successIcon: {
    width: 48, height: 48, borderRadius: '50%',
    background: 'var(--accent-light)', color: 'var(--accent)',
    border: '2px solid var(--accent)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20,
  },
  successTitle: {
    fontFamily: 'var(--font-heading)', fontSize: 18, fontWeight: 700,
    color: 'var(--text-primary)', marginBottom: 6,
  },
  successDesc: { fontSize: 15, color: 'var(--text-secondary)', maxWidth: 300, lineHeight: 1.55 },
  detailsList: { display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 },
  detailItem: {
    display: 'flex', gap: 12, alignItems: 'center', padding: 12,
    borderRadius: 12, border: '1px solid var(--border-light)', transition: 'all 0.15s ease',
  },
  detailItemPh: {
    display: 'flex', gap: 12, alignItems: 'center', padding: 12,
    borderRadius: 12, border: '1px dashed var(--border)',
  },
  detailIcon: {
    width: 40, height: 40, borderRadius: 10,
    background: 'var(--accent-light)', color: 'var(--accent)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  detailIconPh: {
    width: 40, height: 40, borderRadius: 10,
    border: '1px dashed var(--border)', color: 'var(--text-tertiary)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  detailLabel: {
    fontSize: 12, fontWeight: 600, color: 'var(--text-tertiary)',
    textTransform: 'uppercase', letterSpacing: '0.04em',
  },
  detailValue: { fontSize: 14, fontWeight: 500, color: 'var(--text-primary)', wordBreak: 'break-word' },
  detailValuePh: { fontSize: 14, color: 'var(--text-tertiary)', fontStyle: 'italic' },
  guide: {
    padding: 14, border: '1px dashed var(--border)', borderRadius: 12,
    background: 'var(--bg-primary)', fontSize: 13, color: 'var(--text-secondary)',
    textAlign: 'center', lineHeight: 1.5,
  },
  code: {
    fontFamily: 'var(--font-mono)', fontSize: '0.85em',
    background: 'var(--accent-light)', color: 'var(--accent)',
    padding: '2px 5px', borderRadius: 3,
  },
  socialSection: { marginTop: 'auto' },
  socialLabel: {
    fontSize: 13, fontWeight: 600, color: 'var(--text-tertiary)',
    textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 12,
  },
  socialGrid: { display: 'flex', flexDirection: 'column', gap: 8 },
  socialBtn: {
    display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px',
    borderRadius: 12, fontSize: 14, fontWeight: 500, color: 'var(--text-secondary)',
    border: '1px solid var(--border-light)', transition: 'all 0.15s ease',
  },
  socialBtnPh: {
    display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px',
    borderRadius: 12, fontSize: 14, color: 'var(--text-tertiary)',
    border: '1px dashed var(--border)', cursor: 'not-allowed',
  },
};

export default Contact;
