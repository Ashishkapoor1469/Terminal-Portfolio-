import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export default function PageTransition({ children, className = '' }) {
  const ref = useRef();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const tl = gsap.timeline();
    tl.fromTo(el, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' });

    return () => tl.kill();
  }, []);

  return (
    <div ref={ref} className={`page-wrapper ${className}`} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}
