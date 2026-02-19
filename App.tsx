import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Discovery } from './pages/Discovery';
import { Studio } from './pages/Studio';
import { Pipeline } from './pages/Pipeline';
import { Preview } from './pages/Preview';
import { Login } from './pages/Login';
import { Settings } from './pages/Settings';
import { AppRoute } from './types';
import { useAuth } from './contexts/AuthContext';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(AppRoute.LOGIN);
  const { isAuth } = useAuth();

  // Redirect to Dashboard on login, or Login on logout
  useEffect(() => {
    if (isAuth) {
      // If we are on login page but authenticated, go to dashboard
      if (currentRoute === AppRoute.LOGIN) {
        setCurrentRoute(AppRoute.DASHBOARD);
      }
    } else {
      setCurrentRoute(AppRoute.LOGIN);
    }
  }, [isAuth]);

  const renderContent = () => {
    switch (currentRoute) {
      case AppRoute.LOGIN:
        return <Login />;
      case AppRoute.DASHBOARD:
        return <Dashboard onNavigate={setCurrentRoute} />;
      case AppRoute.DISCOVERY:
        return <Discovery />;
      case AppRoute.STUDIO:
        return <Studio onNavigate={setCurrentRoute} />;
      case AppRoute.PIPELINE:
        return <Pipeline onNavigate={setCurrentRoute} />;
      case AppRoute.PREVIEW:
        return <Preview onNavigate={setCurrentRoute} />;
      case AppRoute.SETTINGS:
        return <Settings onNavigate={setCurrentRoute} />;
      default:
        return <Dashboard onNavigate={setCurrentRoute} />;
    }
  };

  // If not authenticated, force Login view without Layout
  if (!isAuth) {
    return <Login />;
  }

  return (
    <Layout currentRoute={currentRoute} onNavigate={setCurrentRoute}>
      {renderContent()}
    </Layout>
  );
}