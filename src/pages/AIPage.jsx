import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import PageTransition from '../components/PageTransition';

/* ===================== ASCII SYSTEM MAP ===================== */
const ASCII_ART = `
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║   ┌──────────┐        ┌──────────┐        ┌──────────┐   ║
║   │  CLIENT  │ ─────▶ │   API    │ ─────▶ │ SERVICE  │   ║
║   └──────────┘        └──────────┘        └──────────┘   ║
║         │                    │                    │      ║
║         ▼                    ▼                    ▼      ║
║   ┌──────────┐        ┌──────────┐        ┌──────────┐   ║
║   │  CACHE   │        │  QUEUE   │        │ DATABASE │   ║
║   └──────────┘        └──────────┘        └──────────┘   ║
║                                                            ║
║              DISTRIBUTED  SYSTEM  CORE                     ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
`;

/* ===================== SYSTEM SECTIONS ===================== */
const SECTIONS = [
  {
    title: '> system.purpose',
    content:
      'This system reflects my approach to designing production-grade software: predictable behavior, clear boundaries, and components that scale without becoming fragile. The goal is reliability first, complexity only where it is justified.',
  },
  {
    title: '> system.architecture',
    content:
      'The architecture follows a modular service-oriented design. Stateless APIs handle request orchestration, Redis is used for caching and rate limiting, queues manage background workloads, and databases are isolated per domain to avoid tight coupling.',
  },
  {
    title: '> system.scaling',
    content:
      'Horizontal scaling is achieved through containerization and load balancing. Performance bottlenecks are reduced via aggressive caching, async job processing, and clear read/write separation across services.',
  },
  {
    title: '> system.reliability',
    content:
      'Failure is treated as a first-class concern. Timeouts, retries, idempotent operations, and graceful degradation ensure the system remains stable even under partial outages or traffic spikes.',
  },
];

export default function SystemDesignPage() {
  const navigate = useNavigate();
  const asciiRef = useRef(null);
  const sectionsRef = useRef([]);
  const headerRef = useRef(null);

  useEffect(() => {
    /* Header boot animation */
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
    );

    /* ASCII boot + glow */
    gsap.fromTo(
      asciiRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out', delay: 0.3 }
    );

    gsap.to(asciiRef.current, {
      textShadow: '0 0 18px rgba(0,255,136,0.6)',
      duration: 2.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    /* Section reveal */
    sectionsRef.current.forEach((el, i) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          delay: 0.7 + i * 0.18,
          ease: 'power2.out',
        }
      );
    });
  }, []);

  return (
    <PageTransition>
      <div
        style={{
          maxWidth: '760px',
          margin: '0 auto',
          padding: '2rem 1.5rem',
          fontFamily: 'var(--font-mono)',
        }}
      >
        {/* HEADER */}
        <h1
          ref={headerRef}
          style={{
            color: '#00ff88',
            fontSize: '1.7rem',
            marginBottom: '1.5rem',
            textShadow: '0 0 12px rgba(0,255,136,0.35)',
            opacity: 0,
          }}
        >
          {'> initialize system_core'}
        </h1>

        {/* ASCII SYSTEM MAP */}
        <pre
          ref={asciiRef}
          style={{
            color: '#00ff88',
            fontSize: '0.72rem',
            lineHeight: 1.45,
            textAlign: 'center',
            marginBottom: '2.2rem',
            fontFamily: 'var(--font-mono)',
            opacity: 0,
          }}
        >
          {ASCII_ART}
        </pre>

        {/* SECTIONS */}
        <div style={{ display: 'grid', gap: '1.6rem' }}>
          {SECTIONS.map((section, i) => (
            <div
              key={section.title}
              ref={(el) => (sectionsRef.current[i] = el)}
              style={{
                padding: '1.2rem 1.3rem',
                borderRadius: '10px',
                border: '1px solid rgba(0,255,136,0.18)',
                background:
                  'linear-gradient(180deg, rgba(0,255,136,0.06), rgba(0,255,136,0.015))',
                boxShadow: '0 0 18px rgba(0,255,136,0.06)',
                opacity: 0,
              }}
            >
              <h2
                style={{
                  color: '#00e5ff',
                  fontSize: '1rem',
                  marginBottom: '0.6rem',
                }}
              >
                {section.title}
              </h2>

              <p
                style={{
                  color: '#c0ffd0',
                  fontSize: '0.92rem',
                  lineHeight: 1.75,
                }}
              >
                {section.content}
              </p>
            </div>
          ))}
        </div>

        {/* STATUS BAR */}
        <div
          style={{
            marginTop: '2.2rem',
            padding: '1rem 1.2rem',
            borderRadius: '10px',
            border: '1px solid rgba(0,229,255,0.18)',
            background: 'rgba(0,229,255,0.04)',
          }}
        >
          <p
            style={{
              color: '#00e5ff',
              fontSize: '0.85rem',
              margin: 0,
            }}
          >
            {'> status: RUNNING | uptime: 99.98% | avg latency: 42ms | errors: 0.01%'}
          </p>
        </div>

        {/* BACK BUTTON */}
        <button
          onClick={() => navigate('/terminal')}
          style={{
            marginTop: '2rem',
            background: 'transparent',
            border: '1px solid rgba(0,255,136,0.35)',
            color: '#00ff88',
            padding: '0.65rem 1.4rem',
            fontSize: '0.85rem',
            cursor: 'pointer',
            borderRadius: '6px',
            fontFamily: 'var(--font-mono)',
            transition: 'all 0.25s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(0,255,136,0.12)';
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