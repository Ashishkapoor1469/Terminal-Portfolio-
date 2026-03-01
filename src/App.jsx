import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TerminalProvider } from './context/TerminalContext';
import LandingPage from './pages/LandingPage';
import TerminalPage from './pages/TerminalPage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import SkillsPage from './pages/SkillsPage';
import AIPage from './pages/AIPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  return (
    <BrowserRouter>
      <TerminalProvider>
        {/* CRT overlays */}
        <div className="scanline-overlay" />
        <div className="noise-overlay" />

        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/terminal" element={<TerminalPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/ai" element={<AIPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </TerminalProvider>
    </BrowserRouter>
  );
}
