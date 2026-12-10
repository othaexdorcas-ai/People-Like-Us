/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PageId } from './types.ts';
import { Header } from './components/Header.tsx';
import { Footer } from './components/Footer.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';

export default function App() {
  // Initialize page from window hash if available (e.g. #about, #contact)
  const getInitialPage = (): PageId => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (hash === 'about') return 'about';
      if (hash === 'contact') return 'contact';
      if (hash === 'home') return 'home';
    }
    return 'home';
  };

  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);

  // Sync state with browser hash changes (browser back/forward buttons)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (hash === 'about') setCurrentPage('about');
      else if (hash === 'contact') setCurrentPage('contact');
      else setCurrentPage('home');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : page;
  };

  // Update document title dynamically based on current page
  useEffect(() => {
    if (currentPage === 'about') {
      document.title = 'About People Like Us (PLU) – Story & Values';
    } else if (currentPage === 'contact') {
      document.title = 'Contact People Like Us (PLU) – Get In Touch';
    } else {
      document.title = 'People Like Us (PLU) – We Think With Data';
    }
  }, [currentPage]);

  return (
    <div className="min-h-screen flex flex-col bg-[#EFEFFF] text-[#000078]">
      {/* Header with Top Bar Contract */}
      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      {/* Main Page Content */}
      <main className="flex-1 w-full" id="main-content">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'contact' && <ContactPage />}
      </main>

      {/* Consistent Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
