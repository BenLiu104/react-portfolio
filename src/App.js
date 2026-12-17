import React, { useEffect, useState } from 'react';
import Navigation, { PAGES } from './components/Navigation';
import About from './components/pages/About';
import Portfolio from './components/pages/Portfolio';
import Resume from './components/pages/Resume';
import Header from './components/Header';
import Footer from './components/Footer';

const getPageFromHash = () => {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  return PAGES.some((p) => p.id === hash) ? hash : 'about';
};

const App = () => {
  const [page, setPage] = useState(getPageFromHash);

  // Keep the current tab in sync with the URL so refresh, back/forward and shared links work.
  useEffect(() => {
    const onHashChange = () => {
      setPage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const current = PAGES.find((p) => p.id === page);
    document.title = `${current.label} | Ben Liu`;
  }, [page]);

  const renderPage = () => {
    switch (page) {
      case 'portfolio':
        return <Portfolio />;
      case 'resume':
        return <Resume />;
      default:
        return <About />;
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navigation currentPage={page} />
      {page === 'about' && <Header />}
      <main id="main" className="flex-grow-1" tabIndex="-1">
        <div key={page} className="page-fade">
          {renderPage()}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
