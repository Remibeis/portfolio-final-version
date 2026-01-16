import { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [copied, setCopied] = useState(null);

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const contactMethods = [
    {
      id: 'email',
      label: 'EMAIL',
      value: 'RemiBeis12@protonmail.com',
      icon: '@',
      action: () => copyToClipboard('RemiBeis12@protonmail.com', 'email'),
      link: 'mailto:RemiBeis12@protonmail.com',
    },
    {
      id: 'phone',
      label: 'PHONE',
      value: '06.15.80.16.58',
      icon: '#',
      action: () => copyToClipboard('0615801658', 'phone'),
      link: 'tel:+33615801658',
    },
    {
      id: 'github',
      label: 'GITHUB',
      value: 'github.com/Remibeis',
      icon: '/>',
      link: 'https://github.com/Remibeis',
      external: true,
    },
  ];

  return (
    <div className="contact-container">
      {/* Background */}
      <div className="cyber-grid"></div>
      
      {/* Floating particles */}
      <div className="particles">
        {Array.from({ length: 20 }).map((_, i) => (
          <div 
            key={i} 
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <header className="contact-header">
        <div className="header-tag">// CONNECT</div>
        <h1>
          <span className="bracket">&lt;</span>
          CONTACT_ME
          <span className="bracket">/&gt;</span>
        </h1>
        <p className="header-subtitle">
          Prêt à collaborer ou discuter d'une opportunité ? Initiez la connexion.
        </p>
      </header>

      {/* Terminal Style Contact */}
      <div className="contact-terminal">
        <div className="terminal-header">
          <div className="terminal-dots">
            <span className="dot red"></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>
          </div>
          <span className="terminal-title">contact@remi-beis ~ connection</span>
        </div>

        <div className="terminal-body">
          <div className="terminal-line intro">
            <span className="prompt">$</span>
            <span className="command">./init_contact.sh</span>
          </div>
          <div className="terminal-line response">
            <span className="output">[SUCCESS] Connection channels available:</span>
          </div>

          {/* Contact Cards */}
          <div className="contact-cards">
            {contactMethods.map((method, index) => (
              <div 
                key={method.id} 
                className="contact-card"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="card-icon">{method.icon}</div>
                <div className="card-info">
                  <span className="card-label">{method.label}</span>
                  <span className="card-value">{method.value}</span>
                </div>
                <div className="card-actions">
                  {method.action && (
                    <button 
                      className="action-btn"
                      onClick={(e) => { e.stopPropagation(); method.action(); }}
                    >
                      {copied === method.id ? '[ COPIED ]' : '[ COPY ]'}
                    </button>
                  )}
                  <a 
                    href={method.link} 
                    target={method.external ? '_blank' : '_self'}
                    rel={method.external ? 'noopener noreferrer' : ''}
                    className="action-btn primary"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {method.external ? '[ OPEN ]' : '[ LAUNCH ]'}
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="terminal-line">
            <span className="prompt">$</span>
            <span className="cursor">_</span>
          </div>
        </div>
      </div>

      {/* CV Section */}
      <div className="cv-section">
        <div className="cv-content">
          <div className="cv-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10 9 9 9 8 9"/>
            </svg>
          </div>
          <div className="cv-text">
            <h3>CURRICULUM VITAE</h3>
            <p>Téléchargez mon CV pour découvrir mon parcours complet</p>
          </div>
          <a href="/About Me.pdf" download className="cv-btn">
            <span className="btn-icon">&gt;_</span>
            <span>DOWNLOAD</span>
          </a>
        </div>

        {/* Decorative corners */}
        <div className="cv-corner cv-corner-tl"></div>
        <div className="cv-corner cv-corner-tr"></div>
        <div className="cv-corner cv-corner-bl"></div>
        <div className="cv-corner cv-corner-br"></div>
      </div>

      {/* Response time */}
      <div className="response-info">
        <span className="response-dot"></span>
        <span>Temps de réponse moyen : 24h</span>
      </div>
    </div>
  );
}
