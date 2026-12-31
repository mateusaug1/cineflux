import React, { useState } from 'react';
import { HomeCatalog } from './components/HomeCatalog';
import { LandingPage } from './components/LandingPage';
import { AdminPanel } from './components/admin/AdminPanel';
import { CatalogProvider, useCatalog } from './context/CatalogContext';
import { LanguageProvider } from './context/LanguageContext';
import type { AppView } from './types/media';

const CineFluxApp: React.FC = () => {
  const [view, setView] = useState<AppView>('landing');
  const { db } = useCatalog();

  if (view === 'landing') {
    return (
      <LandingPage
        onEnterCatalog={() => setView('home')}
        onEnterAdmin={() => setView('admin')}
        movieCount={db.movies.length}
        seriesCount={db.series.length}
      />
    );
  }

  if (view === 'admin') {
    return <AdminPanel onBackToCatalog={() => setView('home')} />;
  }

  return (
    <HomeCatalog
      onGoLanding={() => setView('landing')}
      onGoAdmin={() => setView('admin')}
    />
  );
};

export function App() {
  return (
    <LanguageProvider>
      <CatalogProvider>
        <CineFluxApp />
      </CatalogProvider>
    </LanguageProvider>
  );
}

export default App;
