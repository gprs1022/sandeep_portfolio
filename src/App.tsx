import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { ShowreelModal } from './components/ShowreelModal';
import { WhatsappIcon } from './components/SocialIcons';
import { PERSONAL_INFO } from './data/portfolioData';

// Pages
import { Home } from './pages/Home';
import { Work } from './pages/Work';
import { ProjectDetails } from './pages/ProjectDetails';
import { Process } from './pages/Process';
import { CharactersPage } from './pages/CharactersPage';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

// Scroll to top on route change
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export function App() {
  const [loading, setLoading] = useState(true);
  const [showreelOpen, setShowreelOpen] = useState(false);

  return (
    <Router>
      <ScrollToTop />
      
      {/* 1. Studio Preloader */}
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      {/* 2. Custom Cinematic Cursor */}
      <CustomCursor />

      {/* 3. Global 35mm Film Grain Overlay */}
      <div className="film-grain" />

      {/* 4. Main Site Wrapper */}
      <div className="min-h-screen bg-[#0a0908] text-[#f4efe6] flex flex-col justify-between selection:bg-[#ff6b35] selection:text-[#0a0908]">
        <Navbar onOpenShowreel={() => setShowreelOpen(true)} />

        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/work/:id" element={<ProjectDetails />} />
            <Route path="/process" element={<Process />} />
            <Route path="/characters" element={<CharactersPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>

        <Footer />
      </div>

      {/* Global Floating WhatsApp Direct Button */}
      <a
        href={`${PERSONAL_INFO.whatsappUrl}?text=${encodeURIComponent('Hi Sandeep, I visited your portfolio and would like to chat!')}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-[9000] inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-[#0a0908] font-bold text-xs uppercase tracking-wider shadow-2xl shadow-[#25D366]/35 hover:scale-105 transition-all"
      >
        <WhatsappIcon className="w-4 h-4" />
        <span className="hidden sm:inline">WhatsApp Me</span>
      </a>

      {/* Global Master Showreel Modal */}
      <ShowreelModal
        isOpen={showreelOpen}
        onClose={() => setShowreelOpen(false)}
      />
    </Router>
  );
}

export default App;
