import { useState } from 'react';
import { AppProvider } from './context';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import ToastHost from './components/ToastHost';
import OverviewDashboard from './views/OverviewDashboard';
import Pillar1 from './views/Pillar1';
import Pillar2 from './views/Pillar2';
import Pillar3 from './views/Pillar3';
import Pillar4 from './views/Pillar4';
import Pillar5 from './views/Pillar5';
import Pillar6 from './views/Pillar6';
import Disclaimer from './views/Disclaimer';
import type { ViewKey } from './types';

function App() {
  const [view, setView] = useState<ViewKey>('overview');

  return (
    <AppProvider>
      <div className="h-screen flex flex-col bg-slate-950 overflow-hidden">
        <Header />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar active={view} onSelect={setView} />
          <main className="flex-1 overflow-y-auto scrollbar-thin p-6">
            {view === 'overview' && <OverviewDashboard onNavigate={setView} />}
            {view === 'pillar1' && <Pillar1 />}
            {view === 'pillar2' && <Pillar2 />}
            {view === 'pillar3' && <Pillar3 />}
            {view === 'pillar4' && <Pillar4 />}
            {view === 'pillar5' && <Pillar5 />}
            {view === 'pillar6' && <Pillar6 />}
            {view === 'disclaimer' && <Disclaimer onNavigate={setView} />}
          </main>
        </div>
        <Footer onNavigate={setView} />
        <ToastHost />
      </div>
    </AppProvider>
  );
}

export default App;
