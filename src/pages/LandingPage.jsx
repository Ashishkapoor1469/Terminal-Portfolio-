import { useEffect, useState } from 'react';
import Scene3D from '../components/Scene3D';
import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // On mobile, skip 3D and go straight to terminal
  useEffect(() => {
    if (isMobile) {
      navigate('/terminal', { replace: true });
    }
  }, [isMobile, navigate]);

  if (isMobile) return null;

  return <Scene3D />;
}
