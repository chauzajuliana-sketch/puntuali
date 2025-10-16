
import React, { useState, useEffect, useCallback } from 'react';
import { Subject } from './types';
import { MOCK_SUBJECTS } from './constants';
import Navigation from './components/Sidebar'; // El archivo es Sidebar.tsx, contiene el componente Navigation
import Dashboard from './components/Dashboard';
import ScheduleView from './components/ScheduleView';
import Settings from './components/Settings';
import SubjectDetailModal from './components/SubjectDetailModal';

type View = 'dashboard' | 'schedule' | 'settings';

// --- Componente AuthPage definido internamente ---
const AuthPage: React.FC<{ onLoginSuccess: () => void }> = ({ onLoginSuccess }) => {
    const [isLoginView, setIsLoginView] = useState(true);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onLoginSuccess();
    };

    return (
        <div className="auth-container bg-gray-100 dark:bg-slate-900">
            <div className="auth-card">
                <h1 className="auth-title mb-2">puntuali</h1>
                <p className="text-center text-gray-500 dark:text-gray-400 mb-8">
                    {isLoginView ? 'Bienvenido de nuevo' : 'Crea tu cuenta'}
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {!isLoginView && (
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nombre</label>
                            <input id="name" name="name" type="text" required className="auth-input" placeholder="Tu Nombre Completo" />
                        </div>
                    )}
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Correo Electrónico</label>
                        <input id="email" name="email" type="email" autoComplete="email" required className="auth-input" placeholder="tu@email.com" />
                    </div>
                    <div>
                        <label htmlFor="password"className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Contraseña</label>
                        <input id="password" name="password" type="password" autoComplete="current-password" required className="auth-input" placeholder="••••••••" />
                    </div>
                    {isLoginView && (
                         <div className="text-right">
                            <a href="#" className="auth-link">¿Olvidaste tu contraseña?</a>
                        </div>
                    )}
                    <div>
                        <button type="submit" className="auth-button">
                            {isLoginView ? 'Iniciar Sesión' : 'Registrarse'}
                        </button>
                    </div>
                </form>

                <p className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
                    {isLoginView ? '¿No tienes una cuenta?' : '¿Ya tienes una cuenta?'}
                    <button onClick={() => setIsLoginView(!isLoginView)} className="auth-link font-semibold ml-1">
                        {isLoginView ? 'Crea una cuenta' : 'Inicia sesión'}
                    </button>
                </p>
            </div>
        </div>
    );
};


const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      const storedTheme = window.localStorage.getItem('theme');
      if (storedTheme === 'dark' || storedTheme === 'light') {
        return storedTheme;
      }
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    }
    return 'light';
  });

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [subjects] = useState<Subject[]>(MOCK_SUBJECTS);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(theme === 'light' ? 'dark' : 'light');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  }, []);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleSelectSubject = useCallback((subject: Subject) => {
    setSelectedSubject(subject);
  }, []);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard subjects={subjects} onSelectSubject={handleSelectSubject} />;
      case 'schedule':
        return <ScheduleView subjects={subjects} />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard subjects={subjects} onSelectSubject={handleSelectSubject} />;
    }
  };

  if (!isAuthenticated) {
    return <AuthPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="bg-gray-100 dark:bg-slate-900 font-sans text-gray-800 dark:text-gray-200 min-h-screen">
      <Navigation 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        theme={theme} 
        toggleTheme={toggleTheme}
        isSidebarOpen={isSidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
      <main className="pt-16 md:pt-0 md:ml-64 transition-all duration-300">
        <div className="p-4 sm:p-6 md:p-8">
           {renderView()}
        </div>
      </main>

      {selectedSubject && (
        <SubjectDetailModal
          subject={selectedSubject}
          onClose={() => setSelectedSubject(null)}
        />
      )}
    </div>
  );
};

export default App;
