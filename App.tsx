
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { useContent } from './hooks/useContent';
import HomePage from './components/HomePage';
import AdminPage from './components/AdminPage';
import RedirectPage from './components/RedirectPage';

const App: React.FC = () => {
  const { content, isLoading, saveContent } = useContent();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Check for admin token to show debug button etc.
    setIsAdmin(!!localStorage.getItem('amine_admin_auth'));
  }, []);

  if (isLoading || !content) {
    return (
      <div className="bg-gradient-main min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin" style={{ borderColor: 'var(--accent)' }}></div>
      </div>
    );
  }
  
  if (!content) {
    return (
      <div className="bg-gradient-main min-h-screen flex flex-col items-center justify-center p-4 text-center">
        <h1 className="text-2xl font-bold mb-4">Content failed to load</h1>
        <p className="text-[var(--text-sub)] mb-4">Please try reloading the page.</p>
        <button onClick={() => window.location.reload()} className="bg-[var(--accent)] text-black font-bold py-2 px-6 rounded-md">Reload</button>
      </div>
    );
  }

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage content={content} isAdmin={isAdmin} />} />
        <Route path="/admin" element={<AdminPage content={content} saveContent={saveContent} />} />
        <Route path="/r/:slug" element={<RedirectPage content={content} />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
