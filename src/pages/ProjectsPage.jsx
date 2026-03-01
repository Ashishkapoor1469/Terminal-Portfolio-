import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import PageTransition from '../components/PageTransition';
import { projects } from '../data/projects';

export default function ProjectsPage() {
  const navigate = useNavigate();
  const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current.forEach((el, i) => {
      if (el) {
        gsap.fromTo(
          el,
          { opacity: 0, y: 30, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            delay: 0.15 + i * 0.12,
            ease: 'power3.out',
          }
        );
      }
    });
  }, []);

  return (
    <PageTransition>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1
          style={{
            color: '#00ff88',
            fontSize: '1.6rem',
            marginBottom: '1.5rem',
            fontFamily: 'var(--font-mono)',
            textShadow: '0 0 10px rgba(0,255,136,0.3)',
          }}
        >
          {'> ls ~/projects'}
        </h1>

        <div style={{ display: 'grid', gap: '1rem' }}>
          {projects.map((project, i) => (
            <div
              key={project.slug}
              ref={(el) => (cardsRef.current[i] = el)}
              onClick={() => navigate(`/projects/${project.slug}`)}
              style={{
                border: '1px solid rgba(0,255,136,0.12)',
                borderRadius: '10px',
                padding: '1.25rem',
                background: 'rgba(0,255,136,0.02)',
                cursor: 'pointer',
                transition: 'all 0.3s',
                opacity: 0,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#00ff88';
                e.currentTarget.style.background = 'rgba(0,255,136,0.06)';
                e.currentTarget.style.transform = 'translateX(6px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(0,255,136,0.12)';
                e.currentTarget.style.background = 'rgba(0,255,136,0.02)';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <h2
                  style={{
                    color: '#00e5ff',
                    fontSize: '1.1rem',
                    fontFamily: 'var(--font-mono)',
                    marginBottom: '0.3rem',
                  }}
                >
                  {project.name}
                </h2>
                <span style={{ color: '#4a7a5a', fontSize: '0.75rem' }}>→</span>
              </div>
              <p style={{ color: '#4a7a5a', fontSize: '0.85rem', marginBottom: '0.7rem' }}>
                {project.tagline}
              </p>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                {project.tech.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    style={{
                      fontSize: '0.7rem',
                      color: '#00ff88',
                      border: '1px solid rgba(0,255,136,0.2)',
                      borderRadius: '3px',
                      padding: '0.15rem 0.4rem',
                      background: 'rgba(0,255,136,0.05)',
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate('/terminal')}
          style={{
            marginTop: '2rem',
            background: 'transparent',
            border: '1px solid rgba(0,255,136,0.3)',
            color: '#00ff88',
            padding: '0.6rem 1.2rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.85rem',
            cursor: 'pointer',
            borderRadius: '4px',
            transition: 'all 0.2s',
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(0,255,136,0.1)';
            e.target.style.borderColor = '#00ff88';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'transparent';
            e.target.style.borderColor = 'rgba(0,255,136,0.3)';
          }}
        >
          {'← back to terminal'}
        </button>
      </div>
    </PageTransition>
  );
}
