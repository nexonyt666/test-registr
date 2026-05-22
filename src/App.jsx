import React, { useState, useEffect } from 'react'
import AdmissionForm from './components/AdmissionForm'
import AdminPanel from './components/AdminPanel'
import AdminDetail from './components/AdminDetail'
import ThemeSwitcher from './components/ThemeSwitcher'

function App() {
  const [page, setPage] = useState('form'); // 'form' | 'admin' | 'detail'
  const [selectedId, setSelectedId] = useState(null);
  const [theme, setTheme] = useState(() => localStorage.getItem('app-theme') || 'indigo');

  // Hash-based routing
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#admin/')) {
        const id = hash.replace('#admin/', '');
        setSelectedId(id);
        setPage('detail');
      } else if (hash === '#admin') {
        setPage('admin');
        setSelectedId(null);
      } else {
        setPage('form');
        setSelectedId(null);
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Update theme class on HTML element
  useEffect(() => {
    const root = document.documentElement;
    // Remove other theme classes
    root.classList.remove('theme-indigo', 'theme-sunset', 'theme-emerald', 'theme-midnight');
    // Add current theme class
    root.classList.add(`theme-${theme}`);
    localStorage.setItem('app-theme', theme);
  }, [theme]);

  const renderContent = () => {
    if (page === 'admin') {
      return <AdminPanel />;
    }
    if (page === 'detail' && selectedId) {
      return <AdminDetail id={selectedId} />;
    }
    return (
      <div className="min-h-screen py-12 dynamic-bg">
        <AdmissionForm />
      </div>
    );
  };

  return (
    <>
      {renderContent()}
      <ThemeSwitcher currentTheme={theme} onThemeChange={setTheme} />
    </>
  );
}

export default App

