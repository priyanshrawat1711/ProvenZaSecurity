import { useEffect, useState } from 'react';
import { AppProvider } from './context';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import ToastHost from './components/ToastHost';
import LandingPage from './views/LandingPage';
import OverviewDashboard from './views/OverviewDashboard';
import Pillar1 from './views/Pillar1';
import Pillar2 from './views/Pillar2';
import Pillar3 from './views/Pillar3';
import Pillar4 from './views/Pillar4';
import Pillar5 from './views/Pillar5';
import Pillar6 from './views/Pillar6';
import Disclaimer from './views/Disclaimer';
import type { ViewKey } from './types';

type AppRoute =
  | { kind: 'landing' }
  | { kind: 'demo'; view: ViewKey };

const viewKeys: ViewKey[] = ['overview', 'pillar1', 'pillar2', 'pillar3', 'pillar4', 'pillar5', 'pillar6', 'disclaimer'];

function routeFromPath(pathname: string): AppRoute {
  if (pathname === '/' || pathname === '') return { kind: 'landing' };

  const viewName = pathname.replace(/^\/demo\/?/, '') || 'overview';
  const view = viewKeys.find((key) => key === viewName);
  return { kind: 'demo', view: view ?? 'overview' };
}

function pathForView(view: ViewKey) {
  return view === 'overview' ? '/demo' : `/demo/${view}`;
}

function App() {
  const [route, setRoute] = useState<AppRoute>(() => routeFromPath(window.location.pathname));

  useEffect(() => {
    const handlePopState = () => setRoute(routeFromPath(window.location.pathname));
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setRoute(routeFromPath(path));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToView = (view: ViewKey) => navigate(pathForView(view));

  return (
    <AppProvider>
      {route.kind === 'landing' ? (
        <LandingPage onNavigate={navigate} />
      ) : (
        <div className="h-screen flex flex-col bg-slate-950 overflow-hidden">
          <Header onBack={() => navigate('/')} />
          <div className="flex flex-1 overflow-hidden">
            <Sidebar active={route.view} onSelect={navigateToView} />
            <main className="flex-1 overflow-y-auto scrollbar-thin p-6">
              {route.view === 'overview' && <OverviewDashboard onNavigate={navigateToView} />}
              {route.view === 'pillar1' && <Pillar1 />}
              {route.view === 'pillar2' && <Pillar2 />}
              {route.view === 'pillar3' && <Pillar3 />}
              {route.view === 'pillar4' && <Pillar4 />}
              {route.view === 'pillar5' && <Pillar5 />}
              {route.view === 'pillar6' && <Pillar6 />}
              {route.view === 'disclaimer' && <Disclaimer onNavigate={navigateToView} />}
            </main>
          </div>
          <Footer onNavigate={navigateToView} />
          <ToastHost />
        </div>
      )}
    </AppProvider>
  );
}

export default App;
