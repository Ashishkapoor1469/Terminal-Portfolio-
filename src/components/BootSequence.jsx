import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const ASCII_LOGO = `
   █████╗ ██╗     ██████╗ ██████╗ ███████╗
  ██╔══██╗██║    ██╔════╝██╔═══██╗██╔════╝
  ███████║██║    ██║     ██║   ██║█████╗  
  ██╔══██║██║    ██║     ██║   ██║██╔══╝  
  ██║  ██║███████╗╚██████╗╚██████╔╝███████╗
  ╚═╝  ╚═╝╚══════╝ ╚═════╝ ╚═════╝ ╚══════╝

              AI CORE
`;
const BOOT_LINES = [
  { text: '', delay: 100, type: 'default' },
  { text: ASCII_LOGO, delay: 300, type: 'ascii' },
  { text: 'Aperture Intelligence Strategic Operations Environment', delay: 200, type: 'tagline' },
  { text: '', delay: 100, type: 'default' },
  { text: '[ OK ] Initializing core heuristics...', delay: 150, type: 'ok' },
  { text: '[ OK ] Mounting neural pathways at /mnt/synapse', delay: 120, type: 'ok' },
  { text: '[ OK ] Encryption layer 4096-bit active', delay: 100, type: 'ok' },
  { text: '[ OK ] Connecting to global_node_alpha...', delay: 180, type: 'ok' },
  { text: '', delay: 80, type: 'default' },
  { text: '  System ready. Type "help" to see available commands.', delay: 100, type: 'ready' },
  { text: '', delay: 0, type: 'default' },
];

export default function BootSequence({ onComplete }) {
  const [lines, setLines] = useState([]);
  const containerRef = useRef();

  useEffect(() => {
    let timeout;
    let i = 0;

    const addNext = () => {
      if (i >= BOOT_LINES.length) {
        setTimeout(() => onComplete?.(), 400);
        return;
      }
      const line = BOOT_LINES[i];
      i++;
      timeout = setTimeout(() => {
        setLines((prev) => [...prev, line]);
        addNext();
      }, line.delay);
    };

    addNext();
    return () => clearTimeout(timeout);
  }, [onComplete]);

  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(containerRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
    }
  }, []);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [lines]);

  const renderLine = (line, i) => {
    if (line.type === 'ascii') {
      return (
        <pre key={i} className="boot-ascii-logo">{line.text}</pre>
      );
    }
    if (line.type === 'tagline') {
      return (
        <div key={i} className="boot-tagline">{line.text}</div>
      );
    }
    if (line.type === 'ok') {
      return (
        <div key={i} className="boot-ok-line">
          <span className="boot-bracket">[</span>
          <span className="boot-ok-text"> OK </span>
          <span className="boot-bracket">]</span>
          <span className="boot-msg">{line.text.replace('[ OK ]', '')}</span>
        </div>
      );
    }
    if (line.type === 'ready') {
      return (
        <div key={i} className="boot-ready">{line.text}</div>
      );
    }
    return <div key={i} style={{ minHeight: '1.2em' }}>{line.text}</div>;
  };

  return (
    <div className="terminal-container">
      {/* Header Bar */}
      <div className="terminal-header-bar">
        <div className="terminal-header-left">
          <span>Last login: {new Date().toDateString()} on tty1</span>
          <span>Kernel: AI-OS 2.0.4-generic #42-Ubuntu SMP PREEMPT_DYNAMIC</span>
        </div>
        <div className="terminal-header-right">
          <span>SYSTEM: ONLINE</span>
          <span>UPTIME: 42D 12H 09M</span>
        </div>
      </div>

      {/* Boot Content */}
      <div ref={containerRef} className="terminal-output">
        {lines.map((line, i) => renderLine(line, i))}
      </div>

      {/* Footer Bar */}
      <div className="terminal-footer-bar">
        <div className="terminal-footer-left">
          <span>© 2025 AI DYNAMICS</span>
          <span>SESSION: SSH-RSA-4096</span>
        </div>
        <div className="terminal-footer-right">
          <span className="uplink-dot">●</span>
          <span>UPLINK ACTIVE</span>
          <span>NODE: X-772_ORBIT</span>
        </div>
      </div>
    </div>
  );
}
