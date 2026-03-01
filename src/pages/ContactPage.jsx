import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import PageTransition from '../components/PageTransition';

export default function ContactPage() {
  const navigate = useNavigate();
  const formRef = useRef(null);
  const headerRef = useRef(null);
  const footerRef = useRef(null);

  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  /* ================= ANIMATIONS ================= */
  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
    );

    if (formRef.current) {
      gsap.fromTo(
        formRef.current.children,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.1,
          delay: 0.2,
          ease: 'power2.out',
        }
      );
    }

    gsap.fromTo(
      footerRef.current,
      { opacity: 0 },
      { opacity: 1, delay: 0.8, duration: 0.5 }
    );
  }, []);

  /* ================= SUBMIT ================= */
  const handleSubmit = (e) => {
    e.preventDefault();

    gsap.to(formRef.current, {
      opacity: 0,
      y: -12,
      duration: 0.35,
      ease: 'power2.inOut',
      onComplete: () => setSent(true),
    });
  };

  /* ================= STYLES ================= */
  const inputStyle = {
    width: '100%',
    background: 'rgba(0,255,136,0.04)',
    border: '1px solid rgba(0,255,136,0.18)',
    borderRadius: '8px',
    padding: '0.75rem 1rem',
    color: '#c0ffd0',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.85rem',
    outline: 'none',
    transition: 'all 0.2s ease',
  };

  /* ================= SENT STATE ================= */
  if (sent) {
    return (
      <PageTransition>
        <div
          style={{
            maxWidth: '640px',
            margin: '0 auto',
            paddingTop: '4rem',
            textAlign: 'center',
            fontFamily: 'var(--font-mono)',
          }}
        >
          <p style={{ color: '#00ff88', fontSize: '1.2rem', marginBottom: '0.6rem' }}>
            {'> transmission complete'}
          </p>
          <p style={{ color: '#6fae88', fontSize: '0.9rem' }}>
            Message received. I’ll respond shortly.
          </p>

          <button
            onClick={() => navigate('/terminal')}
            style={{
              marginTop: '2.2rem',
              background: 'transparent',
              border: '1px solid rgba(0,255,136,0.35)',
              color: '#00ff88',
              padding: '0.6rem 1.4rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem',
              cursor: 'pointer',
              borderRadius: '6px',
            }}
          >
            {'← back to terminal'}
          </button>
        </div>
      </PageTransition>
    );
  }

  /* ================= FORM ================= */
  return (
    <PageTransition>
      <div
        style={{
          maxWidth: '560px',
          margin: '0 auto',
          padding: '2rem 1.5rem',
          fontFamily: 'var(--font-mono)',
        }}
      >
        {/* HEADER */}
        <div ref={headerRef}>
          <h1
            style={{
              color: '#00ff88',
              fontSize: '1.65rem',
              marginBottom: '0.4rem',
              textShadow: '0 0 12px rgba(0,255,136,0.35)',
            }}
          >
            {'> open secure_channel'}
          </h1>
          <p style={{ color: '#6fae88', fontSize: '0.85rem', marginBottom: '1.8rem' }}>
            End-to-end communication channel. No noise. No spam.
          </p>
        </div>

        {/* FORM */}
        <form ref={formRef} onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.2rem' }}>
          {[
            { label: 'NAME', value: form.name, key: 'name', placeholder: 'Your name' },
            {
              label: 'EMAIL',
              value: form.email,
              key: 'email',
              placeholder: 'you@example.com',
              type: 'email',
            },
          ].map((field) => (
            <div key={field.key}>
              <label
                style={{
                  color: '#6fae88',
                  fontSize: '0.75rem',
                  display: 'block',
                  marginBottom: '0.35rem',
                }}
              >
                {field.label}
              </label>
              <input
                type={field.type || 'text'}
                style={inputStyle}
                value={field.value}
                placeholder={field.placeholder}
                required
                onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                onFocus={(e) => (e.target.style.borderColor = '#00ff88')}
                onBlur={(e) => (e.target.style.borderColor = 'rgba(0,255,136,0.18)')}
              />
            </div>
          ))}

          <div>
            <label
              style={{
                color: '#6fae88',
                fontSize: '0.75rem',
                display: 'block',
                marginBottom: '0.35rem',
              }}
            >
              MESSAGE
            </label>
            <textarea
              style={{ ...inputStyle, minHeight: '130px', resize: 'vertical' }}
              value={form.message}
              placeholder="Your message..."
              required
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              onFocus={(e) => (e.target.style.borderColor = '#00ff88')}
              onBlur={(e) => (e.target.style.borderColor = 'rgba(0,255,136,0.18)')}
            />
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            style={{
              marginTop: '0.5rem',
              background: 'rgba(0,255,136,0.1)',
              border: '1px solid rgba(0,255,136,0.35)',
              color: '#00ff88',
              padding: '0.75rem 1.6rem',
              fontSize: '0.9rem',
              cursor: 'pointer',
              borderRadius: '8px',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(0,255,136,0.18)';
              e.currentTarget.style.boxShadow = '0 0 18px rgba(0,255,136,0.25)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(0,255,136,0.1)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {'> transmit'}
          </button>
        </form>

        {/* FOOTER LINKS */}
        <div
          ref={footerRef}
          style={{
            marginTop: '2.4rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid rgba(0,255,136,0.12)',
          }}
        >
          <p style={{ color: '#6fae88', fontSize: '0.75rem', marginBottom: '0.8rem' }}>
            ALTERNATE CHANNELS
          </p>

          <div style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap' }}>
            {[
              { label: 'GitHub', url: 'https://github.com/yourusername' },
              { label: 'LinkedIn', url: 'https://linkedin.com/in/yourusername' },
              { label: 'Instagram', url: 'https://instagram.com/yourusername' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: '#00e5ff',
                  fontSize: '0.85rem',
                  textDecoration: 'none',
                }}
              >
                {link.label} →
              </a>
            ))}
          </div>
        </div>

        {/* BACK */}
        <button
          onClick={() => navigate('/terminal')}
          style={{
            marginTop: '1.8rem',
            background: 'transparent',
            border: '1px solid rgba(0,255,136,0.35)',
            color: '#00ff88',
            padding: '0.6rem 1.4rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.85rem',
            cursor: 'pointer',
            borderRadius: '6px',
          }}
        >
          {'← back to terminal'}
        </button>
      </div>
    </PageTransition>
  );
}