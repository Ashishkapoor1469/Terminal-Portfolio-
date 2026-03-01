import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import PageTransition from '../components/PageTransition';

const SKILLS = [
  {
    category: 'Languages',
    items: [
      { name: 'JavaScript / TypeScript', level: 95 },
      { name: 'Python', level: 90 },
      { name: 'Rust', level: 65 },
      { name: 'Go', level: 70 },
      { name: 'C++', level: 60 },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { name: 'React / Next.js', level: 95 },
      { name: 'Three.js / R3F', level: 80 },
      { name: 'GSAP', level: 85 },
      { name: 'Tailwind CSS', level: 90 },
    ],
  },
  {
    category: 'Backend & Infra',
    items: [
      { name: 'Node.js / Express', level: 90 },
      { name: 'PostgreSQL / MongoDB', level: 85 },
      { name: 'Docker / K8s', level: 75 },
      { name: 'AWS / GCP', level: 70 },
    ],
  },
];

export default function SkillsPage() {
  const navigate = useNavigate();
  const barsRef = useRef([]);
  const sectionsRef = useRef([]);

  useEffect(() => {
    sectionsRef.current.forEach((el, i) => {
      if (el) {
        gsap.fromTo(
          el,
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.5, delay: 0.15 + i * 0.15, ease: 'power2.out' }
        );
      }
    });

    barsRef.current.forEach((el, i) => {
      if (el) {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.8,
            delay: 0.4 + i * 0.06,
            ease: 'power3.out',
            transformOrigin: 'left center',
          }
        );
      }
    });
  }, []);

  let barIndex = 0;

  return (
    <PageTransition>
      <div style={{ maxWidth: '720px', margin: '0 auto' }}>
        <h1
          style={{
            color: '#00ff88',
            fontSize: '1.6rem',
            marginBottom: '1.5rem',
            fontFamily: 'var(--font-mono)',
            textShadow: '0 0 10px rgba(0,255,136,0.3)',
          }}
        >
          {'> cat ~/skills.json'}
        </h1>

        <div style={{ display: 'grid', gap: '1.8rem' }}>
          {SKILLS.map((group, gi) => (
            <div
              key={group.category}
              ref={(el) => (sectionsRef.current[gi] = el)}
              style={{ opacity: 0 }}
            >
              <h2
                style={{
                  color: '#00e5ff',
                  fontSize: '1rem',
                  marginBottom: '0.8rem',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                {`// ${group.category}`}
              </h2>
              <div style={{ display: 'grid', gap: '0.6rem' }}>
                {group.items.map((skill) => {
                  const idx = barIndex++;
                  return (
                    <div key={skill.name}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          marginBottom: '0.2rem',
                        }}
                      >
                        <span style={{ color: '#c0ffd0', fontSize: '0.85rem' }}>
                          {skill.name}
                        </span>
                        <span style={{ color: '#4a7a5a', fontSize: '0.75rem' }}>
                          {skill.level}%
                        </span>
                      </div>
                      <div
                        style={{
                          height: '4px',
                          background: 'rgba(0,255,136,0.1)',
                          borderRadius: '2px',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          ref={(el) => (barsRef.current[idx] = el)}
                          style={{
                            height: '100%',
                            width: `${skill.level}%`,
                            background: 'linear-gradient(90deg, #00ff88, #00e5ff)',
                            borderRadius: '2px',
                            transform: 'scaleX(0)',
                            boxShadow: '0 0 8px rgba(0,255,136,0.4)',
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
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
