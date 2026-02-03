import React, { useState } from 'react';
import { ArchiveRoom } from './components/ArchiveRoom';
import { CaseWall } from './components/CaseWall';
import { CaseFile } from './components/CaseFile';
import { CaseCategory, CaseSummary, NavigationState } from './types';

const App: React.FC = () => {
  const [nav, setNav] = useState<NavigationState>({
    view: 'home',
    category: null,
    selectedCaseId: null
  });

  const [selectedCaseSummary, setSelectedCaseSummary] = useState<CaseSummary | null>(null);

  const handleSelectCategory = (category: CaseCategory) => {
    setNav({ view: 'list', category, selectedCaseId: null });
  };

  const handleSelectCase = (summary: CaseSummary) => {
    setSelectedCaseSummary(summary);
    setNav(prev => ({ ...prev, view: 'detail', selectedCaseId: summary.id }));
  };

  const goBackToHome = () => {
    setNav({ view: 'home', category: null, selectedCaseId: null });
  };

  const goBackToList = () => {
    setNav(prev => ({ ...prev, view: 'list', selectedCaseId: null }));
  };

  return (
    <div className="antialiased text-stone-200">
      {nav.view === 'home' && (
        <ArchiveRoom onSelectCategory={handleSelectCategory} />
      )}
      
      {nav.view === 'list' && nav.category && (
        <CaseWall 
          category={nav.category} 
          onBack={goBackToHome}
          onSelectCase={handleSelectCase}
        />
      )}

      {nav.view === 'detail' && selectedCaseSummary && (
        <CaseFile 
          summary={selectedCaseSummary}
          onBack={goBackToList}
        />
      )}
    </div>
  );
};

export default App;
