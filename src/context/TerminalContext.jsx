import { createContext, useContext, useState, useCallback } from 'react';

const TerminalContext = createContext(null);

export function TerminalProvider({ children }) {
  const [history, setHistory] = useState([]);
  const [booted, setBooted] = useState(false);

  const addLine = useCallback((text, type = 'output') => {
    setHistory((prev) => [...prev, { text, type, id: Date.now() + Math.random() }]);
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  return (
    <TerminalContext.Provider value={{ history, addLine, clearHistory, booted, setBooted }}>
      {children}
    </TerminalContext.Provider>
  );
}

export function useTerminalContext() {
  const ctx = useContext(TerminalContext);
  if (!ctx) throw new Error('useTerminalContext must be inside TerminalProvider');
  return ctx;
}
