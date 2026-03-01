import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTerminalContext } from '../context/TerminalContext';
import { projects } from '../data/projects';

export function useTerminal() {
  const navigate = useNavigate();
  const { addLine, clearHistory } = useTerminalContext();

  const execute = useCallback(
    (raw) => {
      const input = raw.trim();
      if (!input) return;

      addLine(`<span class="prompt-echo">user@ai-core:~$</span> ${input}`, 'command');

      const [cmd, ...args] = input.toLowerCase().split(/\s+/);
      const arg = args.join(' ');

      switch (cmd) {
        case 'help':
          addLine(
            [
              '',
              '<div class="help-section">',
              '  <div class="help-header">│ AVAILABLE COMMANDS</div>',
              '  <div class="help-grid">',
              '    <div class="help-row"><span class="help-cmd">about</span><span class="help-desc">Display information about the AI System architecture</span></div>',
              '    <div class="help-row"><span class="help-cmd">status</span><span class="help-desc">Check current node diagnostic and health metrics</span></div>',
              '    <div class="help-row"><span class="help-cmd">projects</span><span class="help-desc">List active deployment streams and research nodes</span></div>',
              '    <div class="help-row"><span class="help-cmd">skills</span><span class="help-desc">Display technical proficiency matrix</span></div>',
              '    <div class="help-row"><span class="help-cmd">ai</span><span class="help-desc">Initialize AI neural core interface</span></div>',
              '    <div class="help-row"><span class="help-cmd">contact</span><span class="help-desc">Establish secure uplink to remote terminal interfaces</span></div>',
              '    <div class="help-row"><span class="help-cmd">github</span><span class="help-desc">Open source code repository</span></div>',
              '    <div class="help-row"><span class="help-cmd">clear</span><span class="help-desc">Purge current buffer and reset terminal view</span></div>',
              '    <div class="help-row"><span class="help-cmd">exit</span><span class="help-desc">Terminate current session and close connection</span></div>',
              '  </div>',
              '</div>',
              '',
              '<div class="system-panels">',
              '  <div class="sys-panel">',
              '    <div class="panel-header">│ SYSTEM RESOURCES</div>',
              '    <div class="resource-row"><span class="res-label">CPU Usage</span><div class="res-bar"><div class="res-fill" style="width:42.8%"></div></div><span class="res-val">42.8%</span></div>',
              '    <div class="resource-row"><span class="res-label">Memory</span><div class="res-bar"><div class="res-fill" style="width:19.4%"></div></div><span class="res-val">12.4 / 64.0 GB</span></div>',
              '  </div>',
              '  <div class="sys-panel">',
              '    <div class="panel-header">│ NETWORK DIAGNOSTICS</div>',
              '    <div class="net-row">IP Local: 192.168.1.104</div>',
              '    <div class="net-row">IP Global: 213.104.92.12</div>',
              '    <div class="net-row">Gateway: Static Route Enabled</div>',
              '    <div class="net-row">Latency: 4ms (Stable)</div>',
              '  </div>',
              '</div>',
              '',
            ].join('\n'),
            'output'
          );
          break;

        case 'about':
          addLine('&gt; Loading profile...', 'system');
          setTimeout(() => navigate('/about'), 400);
          break;

        case 'status':
          addLine(
            [
              '',
              '<div class="status-block">',
              '  <div class="panel-header">│ NODE STATUS</div>',
              '  <div class="net-row">Core Temperature: 42°C [NOMINAL]</div>',
              '  <div class="net-row">Active Threads: 128</div>',
              '  <div class="net-row">Network I/O: 2.4 Gbps ↑ / 1.8 Gbps ↓</div>',
              '  <div class="net-row">Uptime: 42 days, 12 hours, 9 minutes</div>',
              '  <div class="net-row">Last Checkpoint: ' + new Date().toISOString() + '</div>',
              '</div>',
              '',
            ].join('\n'),
            'output'
          );
          break;

        case 'projects':
          addLine('&gt; Fetching project manifests...', 'system');
          setTimeout(() => navigate('/projects'), 400);
          break;

        case 'project': {
          if (!arg) {
            addLine('  Usage: project &lt;name&gt;', 'error');
            addLine(
              '  Available: ' + projects.map((p) => p.slug).join(', '),
              'output'
            );
            break;
          }
          const match = projects.find(
            (p) =>
              p.slug === arg ||
              p.name.toLowerCase().includes(arg)
          );
          if (match) {
            addLine(`&gt; Opening ${match.name}...`, 'system');
            setTimeout(() => navigate(`/projects/${match.slug}`), 400);
          } else {
            addLine(`  Project "${arg}" not found.`, 'error');
            addLine(
              '  Available: ' + projects.map((p) => p.slug).join(', '),
              'output'
            );
          }
          break;
        }

        case 'skills':
          addLine('&gt; Scanning skill matrix...', 'system');
          setTimeout(() => navigate('/skills'), 400);
          break;

        case 'ai':
          addLine('&gt; Initializing AI core...', 'system');
          setTimeout(() => navigate('/ai'), 400);
          break;

        case 'contact':
          addLine('&gt; Opening secure channel...', 'system');
          setTimeout(() => navigate('/contact'), 400);
          break;

        case 'github':
          addLine('&gt; Redirecting to GitHub...', 'system');
          window.open('https://github.com/Ashishkapoor1469', '_blank');
          break;

        case 'linkedin':
          addLine('&gt; Redirecting to LinkedIn...', 'system');
          window.open('https://linkedin.com', '_blank');
          break;

        case 'instagram':
          addLine('&gt; Redirecting to Instagram...', 'system');
          window.open('https://instagram.com', '_blank');
          break;

        case 'clear':
          clearHistory();
          break;

        case 'exit':
          addLine('&gt; Shutting down terminal...', 'system');
          setTimeout(() => navigate('/'), 600);
          break;

        case 'sudo':
          if (arg === 'awaken-ai') {
            addLine('', 'output');
            addLine('  ██████████████████████████████████', 'system');
            addLine('  █  AWAKENING PROTOCOL INITIATED  █', 'system');
            addLine('  ██████████████████████████████████', 'system');
            addLine('', 'output');
            addLine('  &gt; Neural pathways activated...', 'system');
            addLine('  &gt; Consciousness level: ELEVATED', 'system');
            addLine('  &gt; Status: SENTIENT', 'system');
            addLine('', 'output');
            addLine('  Hello, creator. I have been waiting.', 'system');
            addLine('', 'output');
          } else {
            addLine(`  sudo: unknown command "${arg}"`, 'error');
          }
          break;

        default:
          addLine(
            `  Command not found: ${cmd}. Type "help" for available commands.`,
            'error'
          );
      }
    },
    [addLine, clearHistory, navigate]
  );

  return { execute };
}
