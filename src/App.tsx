import React, { useState } from 'react';
import { AppShell } from './components/AppShell';
import { HomePage } from './pages/HomePage';
import { LiveSession } from './pages/LiveSession';
import { CreatorDashboard } from './pages/CreatorDashboard';
import { Challenges } from './pages/Challenges';
import { RecipeMarketplace } from './pages/RecipeMarketplace';

type Page = 'home' | 'live' | 'dashboard' | 'challenges' | 'recipes';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onJoinSession={(sessionId) => {
          setCurrentSessionId(sessionId);
          setCurrentPage('live');
        }} onNavigate={setCurrentPage} />;
      case 'live':
        return <LiveSession sessionId={currentSessionId} onBack={() => setCurrentPage('home')} />;
      case 'dashboard':
        return <CreatorDashboard onNavigate={setCurrentPage} />;
      case 'challenges':
        return <Challenges onNavigate={setCurrentPage} />;
      case 'recipes':
        return <RecipeMarketplace onNavigate={setCurrentPage} />;
      default:
        return <HomePage onJoinSession={(sessionId) => {
          setCurrentSessionId(sessionId);
          setCurrentPage('live');
        }} onNavigate={setCurrentPage} />;
    }
  };

  return (
    <AppShell currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderCurrentPage()}
    </AppShell>
  );
}

export default App;