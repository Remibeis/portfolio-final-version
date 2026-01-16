import { useState } from 'react';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'Rocket Launch',
    category: 'JAVASCRIPT',
    description: 'Animation interactive de lancement de fusée avec contrôles utilisateur. Interface responsive et animations CSS personnalisées.',
    tech: ['JavaScript', 'HTML5', 'CSS3'],
    imageUrl: '/images/Rocketimg.png.png',
  },
  {
    id: 2,
    title: 'API Backend Infra',
    category: 'NODE.JS',
    description: 'API REST avec Express.js pour gestion des employés et projets. Documentation Swagger, Docker et PostgreSQL.',
    tech: ['Node.js', 'Express', 'PostgreSQL', 'Docker'],
    imageUrl: '/images/infrafile.png',
  },
  {
    id: 3,
    title: 'Forum Ynov',
    category: 'FULLSTACK',
    description: 'Application fullstack avec authentification, gestion des messages et API sécurisée. Architecture microservices.',
    tech: ['React', 'Node.js', 'MongoDB', 'Docker'],
    imageUrl: '/images/imgforum.png',
  },
  {
    id: 4,
    title: 'Portfolio v2',
    category: 'REACT',
    description: 'Portfolio personnel avec animations avancées, routing et design cybersécurité. Performance optimisée avec Vite.',
    tech: ['React', 'Vite', 'CSS3'],
    imageUrl: '/images/portefolio.png',
  },
  {
    id: 5,
    title: 'Groupie Tracker',
    category: 'GO',
    description: 'Web app en Go récupérant des données d\'artistes via API. Architecture MVC et templates dynamiques.',
    tech: ['Go', 'HTML Templates', 'JSON API'],
    imageUrl: '/images/groupietrrrr.png',
  },
  {
    id: 6,
    title: 'React Quiz',
    category: 'REACT',
    description: 'Application de quiz interactive avec score en temps réel, états dynamiques et transitions fluides.',
    tech: ['React', 'State Management', 'CSS'],
    imageUrl: '/images/actorquiz.png',
  },
  {
    id: 7,
    title: 'Hangman Web',
    category: 'JAVASCRIPT',
    description: 'Jeu du pendu en JavaScript vanilla avec logique aléatoire et interface stylisée responsive.',
    tech: ['JavaScript', 'HTML5', 'CSS3'],
    imageUrl: '/images/hangman.png',
  },
  {
    id: 8,
    title: 'CTF & OSINT',
    category: 'SECURITY',
    description: 'Résolution de challenges cybersécurité : Follina, Log Analysis, stéganographie. Writeups détaillés.',
    tech: ['Pentesting', 'OSINT', 'Forensics'],
    imageUrl: '/images/tryhackme.png',
  },
];

function ProjectCard({ project, index }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className={`project-card ${isFlipped ? 'flipped' : ''}`}
      onClick={() => setIsFlipped(!isFlipped)}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="card-inner">
        {/* Front */}
        <div className="card-front">
          <div className="card-header">
            <span className="card-index">0{project.id}</span>
            <span className="card-category">{project.category}</span>
          </div>
          
          <h3 className="card-title">{project.title}</h3>
          <p className="card-description">{project.description}</p>
          
          <div className="card-tech">
            {project.tech.map((tech, i) => (
              <span key={i} className="tech-tag">{tech}</span>
            ))}
          </div>

          <div className="card-footer">
            <span className="view-hint">[ CLICK TO VIEW ]</span>
            <span className="card-arrow">&gt;</span>
          </div>

          {/* Decorative corners */}
          <div className="corner corner-tl"></div>
          <div className="corner corner-tr"></div>
          <div className="corner corner-bl"></div>
          <div className="corner corner-br"></div>
        </div>

        {/* Back */}
        <div className="card-back">
          <img src={project.imageUrl} alt={project.title} />
          <div className="back-overlay">
            <span className="back-hint">[ CLICK TO RETURN ]</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <div className="projects-container">
      {/* Background grid */}
      <div className="cyber-grid"></div>

      {/* Header */}
      <header className="projects-header">
        <div className="header-tag">// PORTFOLIO</div>
        <h1>
          <span className="bracket">&lt;</span>
          MY_PROJECTS
          <span className="bracket">/&gt;</span>
        </h1>
        <p className="header-subtitle">
          Une sélection de projets démontrant mes compétences en développement et cybersécurité
        </p>
        <div className="header-hint">
          <span className="hint-icon">&gt;_</span>
          <span>Cliquez sur une carte pour voir l'aperçu</span>
        </div>
      </header>

      {/* Projects Grid */}
      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      {/* Stats */}
      <div className="projects-stats">
        <div className="stat">
          <span className="stat-number">{projects.length}</span>
          <span className="stat-label">Projects</span>
        </div>
        <div className="stat">
          <span className="stat-number">5+</span>
          <span className="stat-label">Technologies</span>
        </div>
        <div className="stat">
          <span className="stat-number">2024</span>
          <span className="stat-label">Year</span>
        </div>
      </div>
    </div>
  );
}
