import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import PageTransition from '../components/PageTransition';

export default function AboutPage() {
  const navigate = useNavigate();
  const containerRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      containerRef.current.children,
      { opacity: 0, y: 10 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power2.out',
      }
    );
  }, []);

  return (
    <PageTransition>
      <div
        ref={containerRef}
        style={{
          maxWidth: '760px',
          margin: '0 auto',
          padding: '2rem 1.5rem',
          fontFamily: 'var(--font-mono)',
          color: '#c0ffd0',
        }}
      >
        {/* WHOAMI */}
        <h1
          style={{
            color: '#00ff88',
            fontSize: '1.7rem',
            marginBottom: '1rem',
            textShadow: '0 0 12px rgba(0,255,136,.35)',
          }}
        >
          {'> whoami'}
        </h1>

        <p style={{ marginBottom: '1rem' }}>
          <span style={{ color: '#00e5ff' }}>Ashish Kapoor</span> — full-stack developer & AI
          enthusiast from India.
        </p>

        <p style={{ marginBottom: '1rem' }}>
          I build systems at the intersection of{' '}
          <span style={{ color: '#00e5ff' }}>design</span>,{' '}
          <span style={{ color: '#00e5ff' }}>engineering</span>, and{' '}
          <span style={{ color: '#00e5ff' }}>machine intelligence</span>.
        </p>

        <p style={{ marginBottom: '2rem' }}>
          From scalable backends to immersive, animated frontends, I focus on creating digital
          experiences that feel fast, intentional, and alive.
        </p>

        {/* STACK */}
        <h2 style={{ color: '#00e5ff', fontSize: '1.1rem', marginBottom: '0.8rem' }}>
          {'> stack --active'}
        </h2>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.6rem',
            marginBottom: '2rem',
          }}
        >
          {[
            'React',
            'Next.js',
            'Node.js',
            'Express',
            'MongoDB',
            'Prisma',
            'Redis',
            'Docker',
            'GSAP',
            'Tailwind CSS',
            'Framer Motion',
            'AI / LLM APIs',
          ].map((tech) => (
            <span
              key={tech}
              style={{
                padding: '0.35rem 0.6rem',
                fontSize: '0.75rem',
                borderRadius: '6px',
                border: '1px solid rgba(0,255,136,.25)',
                background: 'rgba(0,255,136,.05)',
                color: '#00ff88',
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* STATS */}
        <h2 style={{ color: '#00e5ff', fontSize: '1.1rem', marginBottom: '0.8rem' }}>
          {'> stats --summary'}
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: '1rem',
          }}
        >
          {[
            { label: 'Experience', value: '5+ years' },
            { label: 'Projects Built', value: '30+' },
            { label: 'AI Models', value: '12+' },
            { label: 'Coffee Consumed', value: '∞' },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                padding: '1rem',
                borderRadius: '10px',
                background:
                  'linear-gradient(180deg, rgba(0,255,136,.08), rgba(0,255,136,.02))',
                border: '1px solid rgba(0,255,136,.25)',
                boxShadow: '0 0 15px rgba(0,255,136,.08)',
              }}
            >
              <div style={{ fontSize: '0.7rem', color: '#6fae88' }}>{stat.label}</div>
              <div
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: '#00ff88',
                }}
              >
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* BACK */}
        <button
          onClick={() => navigate('/terminal')}
          style={{
            marginTop: '2.5rem',
            background: 'transparent',
            border: '1px solid rgba(0,255,136,.35)',
            color: '#00ff88',
            padding: '0.6rem 1.4rem',
            fontSize: '0.85rem',
            cursor: 'pointer',
            borderRadius: '6px',
            transition: 'all .25s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(0,255,136,.12)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
          }}
        >
          {'← back to terminal'}
        </button>
      </div>
    </PageTransition>
  );
}