import { useState, useEffect, useCallback, useRef } from 'react';
import './IntroSequence.css';

export default function IntroSequence({ onComplete }) {
  const [phase, setPhase] = useState('boot');
  const [bootLines, setBootLines] = useState([]);
  const [glitchIntensity, setGlitchIntensity] = useState(0);
  const [accessGranted, setAccessGranted] = useState(false);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  const BOOT_SEQUENCE = [
    { text: 'BIOS v3.14.159 - SHADOW_OS', delay: 0, type: 'system' },
    { text: 'Initializing kernel...', delay: 200, type: 'normal' },
    { text: '[OK] Loaded stealth modules', delay: 400, type: 'success' },
    { text: '[OK] Network interface: GHOST_NET', delay: 600, type: 'success' },
    { text: 'Establishing encrypted tunnel...', delay: 800, type: 'normal' },
    { text: '> ping target.portfolio.sys', delay: 1100, type: 'command' },
    { text: 'Response: 64 bytes | TTL=128 | time<1ms', delay: 1400, type: 'normal' },
    { text: '> nmap -sS -sV -O target', delay: 1700, type: 'command' },
    { text: 'PORT     STATE    SERVICE', delay: 1900, type: 'header' },
    { text: '22/tcp   open     ssh', delay: 2000, type: 'normal' },
    { text: '80/tcp   open     http', delay: 2100, type: 'normal' },
    { text: '443/tcp  open     https', delay: 2200, type: 'normal' },
    { text: '> exploit --target=firewall --method=zero-day', delay: 2500, type: 'command' },
    { text: '[################] 100% - Firewall bypassed', delay: 2900, type: 'progress' },
    { text: '> inject payload.sh', delay: 3200, type: 'command' },
    { text: '[WARNING] Intrusion detected...', delay: 3500, type: 'warning' },
    { text: '[WARNING] Countermeasures active...', delay: 3700, type: 'warning' },
    { text: '> override --force --stealth', delay: 4000, type: 'command' },
    { text: 'Deploying rootkit...', delay: 4200, type: 'normal' },
    { text: '[OK] Privilege escalation: ROOT', delay: 4500, type: 'success' },
    { text: '[OK] Access level: UNLIMITED', delay: 4700, type: 'success' },
    { text: '', delay: 5000, type: 'break' },
    { text: '████████████████████████████████████████', delay: 5100, type: 'bar' },
    { text: '   >>> SYSTEM BREACH SUCCESSFUL <<<', delay: 5200, type: 'breach' },
    { text: '████████████████████████████████████████', delay: 5300, type: 'bar' },
  ];

  // Matrix rain effect on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF<>{}[]|/\\$#@!%^&*';
    const charArray = chars.split('');
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#0f0';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = charArray[Math.floor(Math.random() * charArray.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        const brightness = Math.random();
        if (brightness > 0.95) {
          ctx.fillStyle = '#fff';
        } else if (brightness > 0.8) {
          ctx.fillStyle = '#0f0';
        } else {
          ctx.fillStyle = `rgba(0, ${150 + Math.random() * 105}, 0, ${0.5 + Math.random() * 0.5})`;
        }

        ctx.fillText(text, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  // Boot sequence
  useEffect(() => {
    if (phase !== 'boot') return;

    BOOT_SEQUENCE.forEach(({ text, delay, type }) => {
      setTimeout(() => {
        setBootLines(prev => [...prev, { text, type }]);
      }, delay);
    });

    setTimeout(() => {
      setPhase('access');
      setGlitchIntensity(1);
    }, 5800);
  }, [phase]);

  // Access granted sequence
  useEffect(() => {
    if (phase !== 'access') return;

    const glitchInterval = setInterval(() => {
      setGlitchIntensity(Math.random());
    }, 50);

    setTimeout(() => {
      clearInterval(glitchInterval);
      setGlitchIntensity(0);
      setAccessGranted(true);
    }, 1500);

    setTimeout(() => {
      setPhase('complete');
      setTimeout(onComplete, 600);
    }, 3000);

    return () => clearInterval(glitchInterval);
  }, [phase, onComplete]);

  const handleSkip = useCallback(() => {
    setPhase('complete');
    setTimeout(onComplete, 100);
  }, [onComplete]);

  return (
    <div 
      className={`intro-overlay ${phase === 'complete' ? 'fade-out' : ''}`} 
      onClick={handleSkip}
      style={{
        '--glitch-intensity': glitchIntensity,
      }}
    >
      <canvas ref={canvasRef} className="matrix-canvas" />
      <div className="scan-line" />
      <div className="crt-flicker" />

      <div className="glitch-container">
        <div className="glitch-slice glitch-slice-1" />
        <div className="glitch-slice glitch-slice-2" />
        <div className="glitch-slice glitch-slice-3" />
      </div>

      <div className={`cyber-terminal ${phase === 'access' ? 'terminal-shake' : ''}`}>
        <div className="terminal-chrome">
          <div className="chrome-dots">
            <span className="dot dot-red" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
          </div>
          <div className="chrome-title">
            <span className="blink-fast">●</span> root@SHADOW_SYS ~ breach_protocol.sh
          </div>
          <div className="chrome-status">
            <span className="status-text">ENCRYPTED</span>
            <span className="status-icon">🔒</span>
          </div>
        </div>

        <div className="terminal-content">
          <div className="boot-lines">
            {bootLines.map((line, i) => (
              <div 
                key={i} 
                className={`boot-line line-${line.type}`}
                style={{ animationDelay: `${i * 0.02}s` }}
              >
                {line.type === 'command' && <span className="prompt">$ </span>}
                {line.text}
                {i === bootLines.length - 1 && phase === 'boot' && (
                  <span className="cursor-blink">▊</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="terminal-decoration top-left" />
        <div className="terminal-decoration top-right" />
        <div className="terminal-decoration bottom-left" />
        <div className="terminal-decoration bottom-right" />
      </div>

      <div className={`access-overlay ${accessGranted ? 'show' : ''}`}>
        <div className="access-container">
          <div className="hex-background">
            {Array.from({ length: 30 }).map((_, i) => (
              <div 
                key={i} 
                className="hex-cell"
                style={{ 
                  animationDelay: `${i * 0.05}s`,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
              />
            ))}
          </div>
          
          <div className="access-rings">
            <div className="ring ring-1" />
            <div className="ring ring-2" />
            <div className="ring ring-3" />
          </div>

          <div className="access-text-container">
            <div className="access-label">IDENTITY VERIFIED</div>
            <div className="access-main">
              <span className="letter" style={{ animationDelay: '0.1s' }}>A</span>
              <span className="letter" style={{ animationDelay: '0.15s' }}>C</span>
              <span className="letter" style={{ animationDelay: '0.2s' }}>C</span>
              <span className="letter" style={{ animationDelay: '0.25s' }}>E</span>
              <span className="letter" style={{ animationDelay: '0.3s' }}>S</span>
              <span className="letter" style={{ animationDelay: '0.35s' }}>S</span>
            </div>
            <div className="access-sub">
              <span className="letter" style={{ animationDelay: '0.5s' }}>G</span>
              <span className="letter" style={{ animationDelay: '0.55s' }}>R</span>
              <span className="letter" style={{ animationDelay: '0.6s' }}>A</span>
              <span className="letter" style={{ animationDelay: '0.65s' }}>N</span>
              <span className="letter" style={{ animationDelay: '0.7s' }}>T</span>
              <span className="letter" style={{ animationDelay: '0.75s' }}>E</span>
              <span className="letter" style={{ animationDelay: '0.8s' }}>D</span>
            </div>
            <div className="access-welcome">Bienvenue sur mon portfolio</div>
          </div>

          <div className="data-streams">
            <div className="stream stream-left">
              {Array.from({ length: 20 }).map((_, i) => (
                <span key={i}>{Math.random().toString(16).substr(2, 8).toUpperCase()}</span>
              ))}
            </div>
            <div className="stream stream-right">
              {Array.from({ length: 20 }).map((_, i) => (
                <span key={i}>{Math.random().toString(16).substr(2, 8).toUpperCase()}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bracket bracket-tl" />
      <div className="bracket bracket-tr" />
      <div className="bracket bracket-bl" />
      <div className="bracket bracket-br" />

      <div className="status-bar">
        <span className="status-item">
          <span className="pulse-dot" /> SECURE CONNECTION
        </span>
        <span className="status-item">ENCRYPTION: AES-256</span>
        <span className="status-item">LAT: 48.8566° N | LON: 2.3522° E</span>
      </div>

      <div className="skip-text">[ CLICK TO SKIP ]</div>
    </div>
  );
}
