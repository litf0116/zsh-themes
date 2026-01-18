'use client';

import { useEffect, useRef, useState } from 'react';
import { Terminal } from '@xterm/xterm';
import { FitAddon } from '@xterm/addon-fit';
import '@xterm/xterm/css/xterm.css';

interface TerminalPreviewProps {
  themeName?: string;
  className?: string;
}

export function TerminalPreview({ themeName = 'robbyrussell', className }: TerminalPreviewProps) {
  const terminalRef = useRef<HTMLDivElement>(null);
  const xtermRef = useRef<Terminal | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!terminalRef.current) return;

    const themeStyles: Record<string, { prompt: string; colors: { background: string; foreground: string } }> = {
      robbyrussell: {
        prompt: '\x1b[32muser@macbook\x1b[0m \x1b[34m~/projects\x1b[0m $ ',
        colors: { background: '#000000', foreground: '#ffffff' },
      },
      agnoster: {
        prompt: '\x1b[33m➜ \x1b[32m~/projects\x1b[0m \x1b[37m git:(main) \x1b[0m$ ',
        colors: { background: '#1a1a2e', foreground: '#e0e0e0' },
      },
      powerlevel10k: {
        prompt: '\x1b[38;5;208m╭─\x1b[0m\x1b[38;5;39muser\x1b[0m\x1b[38;5;208m@\x1b[0m\x1b[38;5;39mmacbook\x1b[0m\x1b[38;5;208m in \x1b[0m\x1b[38;5;197m~/projects\x1b[0m\x1b[38;5;208m on \x1b[0m\x1b[38;5;197mgit:main\x1b[0m\x1b[38;5;208m\x1b[0m \x1b[38;5;208m❯\x1b[0m ',
        colors: { background: '#1a1a2e', foreground: '#e0e0e0' },
      },
      minimal: {
        prompt: '\x1b[32muser@macbook\x1b[0m $ ',
        colors: { background: '#000000', foreground: '#ffffff' },
      },
      af_magic: {
        prompt: '\x1b[32m➜ \x1b[37m~/projects\x1b[0m $ ',
        colors: { background: '#1a1a2e', foreground: '#e0e0e0' },
      },
    };

    const style = themeStyles[themeName] || themeStyles.robbyrussell;

    const terminal = new Terminal({
      cursorBlink: true,
      cursorStyle: 'block',
      fontFamily: 'Menlo, Monaco, "Courier New", monospace',
      fontSize: 14,
      theme: {
        background: style.colors.background,
        foreground: style.colors.foreground,
        cursor: '#ffffff',
        selectionBackground: '#444444',
      },
      rows: 12,
      cols: 40,
    });

    const fitAddon = new FitAddon();
    terminal.loadAddon(fitAddon);
    terminal.open(terminalRef.current);
    fitAddon.fit();

    xtermRef.current = terminal;

    const simulateZshPrompt = () => {
      const commands = [
        { cmd: 'ls -la', output: 'total 32\ndrwxr-xr-x  5 user  staff  160 Jan 18 10:30 .\ndrwxr-xr-x  2 user  staff   64 Jan 18 10:30 Documents\ndrwxr-xr-x  3 user  staff   96 Jan 18 10:30 Downloads' },
        { cmd: 'git status', output: 'On branch main\nYour branch is up to date with \'origin/main\'.\n\nnothing to commit, working tree clean' },
        { cmd: 'echo "Hello, zsh!"', output: 'Hello, zsh!' },
        { cmd: 'pwd', output: '/Users/user/projects' },
      ];

      let commandIndex = 0;

      const runCommand = () => {
        if (commandIndex >= commands.length) {
          commandIndex = 0;
        }

        const currentCmd = commands[commandIndex];

        terminal.write(`\r\n${style.prompt}${currentCmd.cmd}\r\n`);
        
        setTimeout(() => {
          terminal.write(`${currentCmd.output}\r\n`);
          commandIndex++;

          setTimeout(() => {
            terminal.write(style.prompt);
            setTimeout(runCommand, 500);
          }, 300);
        }, 200);
      };

      terminal.write(style.prompt);
      setTimeout(runCommand, 1000);
    };

    try {
      simulateZshPrompt();
      setIsLoading(false);
    } catch (err) {
      setError('Failed to initialize terminal');
      setIsLoading(false);
    }

    const handleResize = () => {
      fitAddon.fit();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      terminal.dispose();
    };
  }, [themeName]);

  return (
    <div className={`relative rounded-lg overflow-hidden bg-gray-900 ${className}`}>
      <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <span className="text-sm text-gray-400">Terminal</span>
      </div>
      <div className="p-4">
        <div ref={terminalRef} className="min-h-[280px]" />
      </div>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900/80">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500" />
        </div>
      )}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900/80">
          <p className="text-red-400">{error}</p>
        </div>
      )}
    </div>
  );
}
