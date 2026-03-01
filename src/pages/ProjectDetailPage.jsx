import { useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import PageTransition from '../components/PageTransition';
import { projects } from '../data/projects';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const contentRef = useRef();

  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    if (contentRef.current) {
      const children = contentRef.current.children;
      gsap.fromTo(
        children,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out' }
      );
    }
  }, [slug]);

  if (!project) {
    return (
      <PageTransition>
        <div style={{ maxWidth: '720px', margin: '0 auto' }}>
          <h1 style={{ color: '#ff4444', fontSize: '1.4rem', fontFamily: 'var(--font-mono)' }}>
            {'> error: project not found'}
          </h1>
          <button
            onClick={() => navigate('/projects')}
            style={{
              marginTop: '1rem',
              background: 'transparent',
              border: '1px solid rgba(0,255,136,0.3)',
              color: '#00ff88',
              padding: '0.6rem 1.2rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem',
              cursor: 'pointer',
              borderRadius: '4px',
            }}
          >
            {'← back to projects'}
          </button>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div ref={contentRef} style={{ maxWidth: '720px', margin: '0 auto' }}>
        <h1
          style={{
            color: '#00ff88',
            fontSize: '1.6rem',
            marginBottom: '0.3rem',
            fontFamily: 'var(--font-mono)',
            textShadow: '0 0 10px rgba(0,255,136,0.3)',
          }}
        >
          {`> cat ${project.slug}/README.md`}
        </h1>

        <p style={{ color: '#00e5ff', fontSize: '1.1rem', marginBottom: '1.2rem' }}>
          {project.name}
        </p>

        <div
          style={{
            border: '1px solid rgba(0,255,136,0.1)',
            borderRadius: '8px',
            padding: '1.2rem',
            background: 'rgba(0,255,136,0.02)',
            marginBottom: '1.2rem',
          }}
        >
          <p style={{ color: '#4a7a5a', fontSize: '0.8rem', marginBottom: '0.5rem' }}>TAGLINE</p>
          <p style={{ color: '#c0ffd0', fontSize: '0.95rem' }}>{project.tagline}</p>
        </div>

        <div
          style={{
            border: '1px solid rgba(0,255,136,0.1)',
            borderRadius: '8px',
            padding: '1.2rem',
            background: 'rgba(0,255,136,0.02)',
            marginBottom: '1.2rem',
          }}
        >
          <p style={{ color: '#4a7a5a', fontSize: '0.8rem', marginBottom: '0.5rem' }}>
            DESCRIPTION
          </p>
          <p style={{ color: '#c0ffd0', fontSize: '0.9rem', lineHeight: 1.7 }}>
            {project.description}
          </p>
        </div>

        <div
          style={{
            border: '1px solid rgba(0,255,136,0.1)',
            borderRadius: '8px',
            padding: '1.2rem',
            background: 'rgba(0,255,136,0.02)',
            marginBottom: '1.2rem',
          }}
        >
          <p style={{ color: '#4a7a5a', fontSize: '0.8rem', marginBottom: '0.5rem' }}>
            TECH STACK
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {project.tech.map((t) => (
              <span
                key={t}
                style={{
                  fontSize: '0.8rem',
                  color: '#00ff88',
                  border: '1px solid rgba(0,255,136,0.25)',
                  borderRadius: '4px',
                  padding: '0.25rem 0.6rem',
                  background: 'rgba(0,255,136,0.08)',
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="neon-link"
              style={{
                border: '1px solid rgba(0,229,255,0.3)',
                borderRadius: '4px',
                padding: '0.5rem 1rem',
                fontSize: '0.85rem',
                fontFamily: 'var(--font-mono)',
              }}
            >
              GitHub →
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="neon-link"
              style={{
                border: '1px solid rgba(0,229,255,0.3)',
                borderRadius: '4px',
                padding: '0.5rem 1rem',
                fontSize: '0.85rem',
                fontFamily: 'var(--font-mono)',
              }}
            >
              Live Demo →
            </a>
          )}
        </div>

        <div style={{ display: 'flex', gap: '0.8rem', marginTop: '2rem' }}>
          <button
            onClick={() => navigate('/projects')}
            style={{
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
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
            }}
          >
            {'← projects'}
          </button>
          <button
            onClick={() => navigate('/terminal')}
            style={{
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
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
            }}
          >
            {'← terminal'}
          </button>
        </div>
      </div>
    </PageTransition>
  );
}
