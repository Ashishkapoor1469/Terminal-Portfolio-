import { useState, useRef, useEffect, useCallback } from 'react';
import { useTerminalContext } from '../context/TerminalContext';
import { useTerminal } from '../hooks/useTerminal';
import BootSequence from './BootSequence';
import gsap from 'gsap';

export default function Terminal() {
  const { history, booted, setBooted } = useTerminalContext();
  const { execute } = useTerminal();
  const [input, setInput] = useState('');
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef();
  const outputRef = useRef();
  const containerRef = useRef();

  const handleBootComplete = useCallback(() => {
    setBooted(true);
  }, [setBooted]);

  useEffect(() => {
    if (booted && inputRef.current) {
      inputRef.current.focus();
    }
  }, [booted]);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    if (booted && containerRef.current) {
      gsap.fromTo(containerRef.current, { opacity: 0 }, { opacity: 1, duration: 0.5 });
    }
  }, [booted]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setCommandHistory((prev) => [...prev, input]);
    setHistoryIndex(-1);
    execute(input);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHistoryIndex((prev) => {
        const next = prev + 1;
        if (next < commandHistory.length) {
          setInput(commandHistory[commandHistory.length - 1 - next]);
          return next;
        }
        return prev;
      });
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHistoryIndex((prev) => {
        const next = prev - 1;
        if (next < 0) {
          setInput('');
          return -1;
        }
        setInput(commandHistory[commandHistory.length - 1 - next]);
        return next;
      });
    }
  };

  const focusInput = () => {
    if (inputRef.current) inputRef.current.focus();
  };

  if (!booted) {
    return <BootSequence onComplete={handleBootComplete} />;
  }

  return (
    <div
      ref={containerRef}
      className="terminal-container"
      onClick={focusInput}
      style={{ opacity: 0 }}
    >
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

      {/* Terminal Output */}
      <div ref={outputRef} className="terminal-output">
        {history.map((line) => (
          <div
            key={line.id}
            className={`terminal-line terminal-line--${line.type}`}
            dangerouslySetInnerHTML={{ __html: line.text }}
          />
        ))}
      </div>

      {/* Input Row */}
      <form onSubmit={handleSubmit} className="terminal-input-row">
        <span className="prompt">user@ai-core:~$</span>
        <input
          ref={inputRef}
          value={input}
          placeholder='Type help to get started'
          style={{ fontStyle: "italic" }}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoComplete="off"
          autoFocus
        />
        <span className="cursor-blink" style={{ color: '#00ff88', fontSize: '16px' }}>
          ▌
        </span>
      </form>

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
