import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import IntroSequence from './components/IntroSequence';
import Accueil from './pages/Accueil';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import './App.css';

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [contentVisible, setContentVisible] = useState(false);

  // Vérifier si l'intro a déjà été vue dans cette session
  useEffect(() => {
    const introSeen = sessionStorage.getItem('introSeen');
    if (introSeen) {
      setShowIntro(false);
      setContentVisible(true);
    }
  }, []);

  const handleIntroComplete = () => {
    sessionStorage.setItem('introSeen', 'true');
    setShowIntro(false);
    // Petit délai pour l'animation de fade-in du contenu
    setTimeout(() => setContentVisible(true), 100);
  };

  return (
    <>
      {showIntro && <IntroSequence onComplete={handleIntroComplete} />}
      <Router>
        <div className={`app-content ${contentVisible ? 'visible' : ''}`}>
          <Navbar />
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </Router>
    </>
  );
}

export default App;



