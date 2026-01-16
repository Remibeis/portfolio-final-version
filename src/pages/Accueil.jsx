import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Accueil.css';
import tryhackme from '../assets/thm-banner.png';

export default function Accueil() {
  const [typedText, setTypedText] = useState('');
  const [activeCategory, setActiveCategory] = useState('security');
  const fullText = 'Cybersecurity Student & Developer';

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);
    return () => clearInterval(timer);
  }, []);

  const skillCategories = {
    security: {
      title: 'CYBERSECURITY',
      icon: '☠',
      color: '#0f0',
      skills: [
        { name: 'Nmap', type: 'Recon' },
        { name: 'Gobuster', type: 'Enum' },
        { name: 'Burp Suite', type: 'Web' },
        { name: 'Metasploit', type: 'Exploit' },
        { name: 'Reverse Shell', type: 'Post' },
        { name: 'fail2ban', type: 'Defense' },
      ]
    },
    osint: {
      title: 'OSINT',
      icon: '◎',
      color: '#0ff',
      skills: [
        { name: 'CyberChef', type: 'Decode' },
        { name: 'dCode', type: 'Analyze' },
        { name: 'EXIF Tools', type: 'Meta' },
        { name: 'QuickStego', type: 'Stegano' },
        { name: 'VirusTotal', type: 'Scan' },
        { name: 'PimEyes', type: 'OSINT' },
      ]
    },
    dev: {
      title: 'DEV & DEVOPS',
      icon: '⬡',
      color: '#f0f',
      skills: [
        { name: 'Node.js', type: 'Backend' },
        { name: 'React', type: 'Frontend' },
        { name: 'Docker', type: 'Container' },
        { name: 'Git', type: 'Version' },
        { name: 'JWT Auth', type: 'Auth' },
        { name: 'Swagger', type: 'API' },
      ]
    },
    network: {
      title: 'SYS & NETWORK',
      icon: '◈',
      color: '#ff0',
      skills: [
        { name: 'Linux', type: 'Kali/Ubuntu' },
        { name: 'WSL2', type: 'Windows' },
        { name: 'TCP/IP', type: 'Protocol' },
        { name: 'DNS/DHCP', type: 'Services' },
        { name: 'Cisco Packet', type: 'Network' },
        { name: 'Active Dir.', type: 'AD' },
      ]
    },
  };

  const softSkills = [
    'Travail d\'équipe', 'Curiosité', 'Autonomie', 
    'Rigueur', 'Communication', 'Sociable', 'Ambitieux'
  ];

  const passions = [
    { icon: '◆', name: 'Musculation' },
    { icon: '◆', name: 'Moto' },
    { icon: '◆', name: 'Sorties' },
    { icon: '◆', name: 'Networking' },
    { icon: '◆', name: 'Cybersec' },
  ];

  const stats = [
    { value: 'Top 7%', label: 'Rank' },
    { value: '71', label: 'Rooms' },
    { value: '13', label: 'Badges' },
  ];

  return (
    <div className="home-container">
      <div className="cyber-grid"></div>
      
      {/* Background Particles */}
      <div className="bg-particles">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${15 + Math.random() * 10}s`
          }}/>
        ))}
      </div>

      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">AVAILABLE FOR WORK</div>
          
          <h1 className="hero-name">
            <span className="name-line">REMI</span>
            <span className="name-line outline">BEIS</span>
          </h1>
          
          <div className="hero-typing">
            <span className="typing-prompt">$</span>
            <span className="typing-text">{typedText}</span>
            <span className="typing-cursor">_</span>
          </div>

          <p className="hero-desc">
            Passionné par le <span className="hl-green">hacking éthique</span> et les CTF.
            <br/>
            Objectif : <span className="hl-cyan">créer ma boîte IT</span> et toujours me dépasser.
          </p>

          <div className="hero-buttons">
            <Link to="/projects" className="btn-primary">
              <span>Voir mes projets</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link to="/contact" className="btn-secondary">
              <span>Me contacter</span>
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="code-window">
            <div className="code-header">
              <div className="code-dots">
                <span className="dot-r"></span>
                <span className="dot-y"></span>
                <span className="dot-g"></span>
              </div>
              <span className="code-filename">profile.json</span>
            </div>
            <pre className="code-body">{`{
  "name": "Remi Beis",
  "role": "Cybersec Student",
  "seeking": "Alternance",
  "focus": [
    "Pentesting",
    "Web Security",
    "CTF"
  ],
  "goal": "Build my own
           IT company"
}`}</pre>
          </div>
          
          {/* Floating stats */}
          <div className="floating-stats">
            {stats.map((s, i) => (
              <div key={i} className="float-stat" style={{ animationDelay: `${i * 0.2}s` }}>
                <span className="float-value">{s.value}</span>
                <span className="float-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section className="about">
        <div className="section-header">
          <span className="section-num">01</span>
          <h2>À PROPOS</h2>
          <div className="section-line"></div>
        </div>

        <div className="about-content">
          <div className="about-main">
            <div className="motivation-box">
              <div className="box-header">
                <span className="box-icon">⚡</span>
                <span>MOTIVATION</span>
              </div>
              <ul className="motivation-list">
                <li><span className="arrow">→</span> Créer ma propre <span className="hl">entreprise IT</span></li>
                <li><span className="arrow">→</span> Me <span className="hl">surpasser</span> constamment</li>
                <li><span className="arrow">→</span> Comprendre les systèmes pour les <span className="hl">protéger</span></li>
              </ul>
              <div className="box-footer">
                <span className="status-dot"></span>
                <span>DRIVEN BY AMBITION</span>
              </div>
            </div>
          </div>

          <div className="about-side">
            <div className="side-card">
              <div className="card-tag">[SOFT SKILLS]</div>
              <div className="chips">
                {softSkills.map((s, i) => (
                  <span key={i} className="chip">{s}</span>
                ))}
              </div>
            </div>

            <div className="side-card cyan">
              <div className="card-tag">[PASSIONS]</div>
              <div className="passions-list">
                {passions.map((p, i) => (
                  <span key={i} className="passion-tag">
                    <span className="p-icon">{p.icon}</span>
                    {p.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SKILLS ===== */}
      <section className="skills">
        <div className="section-header">
          <span className="section-num">02</span>
          <h2>COMPÉTENCES</h2>
          <div className="section-line"></div>
        </div>

        <div className="skills-tabs">
          {Object.entries(skillCategories).map(([key, cat]) => (
            <button
              key={key}
              className={`skill-tab ${activeCategory === key ? 'active' : ''}`}
              onClick={() => setActiveCategory(key)}
              style={{ '--cat-color': cat.color }}
            >
              <span className="tab-icon">{cat.icon}</span>
              <span className="tab-label">{cat.title}</span>
            </button>
          ))}
        </div>

        <div 
          className="skills-grid" 
          style={{ '--active-color': skillCategories[activeCategory].color }}
        >
          {skillCategories[activeCategory].skills.map((skill, i) => (
            <div 
              key={skill.name} 
              className="skill-card"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <span className="skill-type">{skill.type}</span>
              <span className="skill-name">{skill.name}</span>
              <div className="skill-glow"></div>
            </div>
          ))}
        </div>
        
        <p className="skills-hint">↑ Cliquez sur une catégorie pour explorer ↑</p>
      </section>

      {/* ===== THM ===== */}
      <section className="thm">
        <div className="section-header">
          <span className="section-num">03</span>
          <h2>TRYHACKME</h2>
          <div className="section-line"></div>
        </div>

        <div className="thm-content">
          <div className="thm-banner-box">
            <img src={tryhackme} alt="TryHackMe" className="thm-banner" />
            <div className="thm-rank">TOP 7%</div>
          </div>

          <div className="thm-stats">
            {stats.map((s, i) => (
              <div key={i} className="thm-stat">
                <span className="stat-val">{s.value}</span>
                <span className="stat-lbl">{s.label}</span>
              </div>
            ))}
          </div>

          <p className="thm-desc">
            Sécurité offensive, OSINT, analyse réseau et forensics.
          </p>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="cta">
        <div className="cta-container">
          <span className="cta-tag">[ CONNECT ]</span>
          <h3>Intéressé ?</h3>
          <p>Discutons de projets, d'alternance ou de cybersécurité.</p>
          <Link to="/contact" className="btn-primary large">
            <span>Me contacter</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}
