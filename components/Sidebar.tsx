import React from 'react';
import { Icon } from './icons/Icon';
import { DashboardIcon } from './icons/DashboardIcon';
import { CalendarIcon } from './icons/CalendarIcon';
import { SettingsIcon } from './icons/SettingsIcon';
import { SunIcon } from './icons/SunIcon';
import { MoonIcon } from './icons/MoonIcon';
import { CloseIcon } from './icons/CloseIcon';

// --- Ícono de Menú definido internamente ---
const MenuIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <Icon {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
  </Icon>
);


type View = 'dashboard' | 'schedule' | 'settings';

interface NavProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  isSidebarOpen: boolean;
  setSidebarOpen: (isOpen: boolean) => void;
}

const NavItem: React.FC<{
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => (
  <button
    onClick={onClick}
    aria-label={label}
    className={`flex items-center w-full text-left p-3 rounded-lg transition-colors duration-200 ${
      isActive
        ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300'
        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700'
    }`}
  >
    <span className="w-7 h-7">{icon}</span>
    <span className="ml-4 font-medium">{label}</span>
  </button>
);

const MobileTopBar: React.FC<{ onMenuClick: () => void }> = ({ onMenuClick }) => (
    <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 flex items-center justify-between px-4 z-30">
        <h1 className="text-xl font-bold text-blue-600 dark:text-blue-400">puntuali</h1>
        <button onClick={onMenuClick} aria-label="Abrir menú" className="p-2 text-gray-600 dark:text-gray-300">
            <MenuIcon className="w-6 h-6"/>
        </button>
    </div>
);

const Navigation: React.FC<NavProps> = ({ currentView, setCurrentView, theme, toggleTheme, isSidebarOpen, setSidebarOpen }) => {
  const handleItemClick = (view: View) => {
    setCurrentView(view);
    setSidebarOpen(false); // Cierra la barra lateral en el móvil después de la navegación
  }
  
  const sidebarContent = (
     <div className="h-full flex flex-col p-4">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">puntuali</h1>
           <button onClick={() => setSidebarOpen(false)} aria-label="Cerrar menú" className="md:hidden p-1 text-gray-600 dark:text-gray-300">
                <CloseIcon className="w-6 h-6"/>
            </button>
        </div>
        <div className="flex-1 space-y-2">
            <NavItem
              label="Panel"
              icon={<DashboardIcon />}
              isActive={currentView === 'dashboard'}
              onClick={() => handleItemClick('dashboard')}
            />
            <NavItem
              label="Horario"
              icon={<CalendarIcon />}
              isActive={currentView === 'schedule'}
              onClick={() => handleItemClick('schedule')}
            />
            <NavItem
              label="Configuración"
              icon={<SettingsIcon />}
              isActive={currentView === 'settings'}
              onClick={() => handleItemClick('settings')}
            />
        </div>
        <div>
           <button
              onClick={toggleTheme}
              aria-label={`Cambiar a modo ${theme === 'light' ? 'oscuro' : 'claro'}`}
              className="flex items-center w-full text-left p-3 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors duration-200"
            >
              {theme === 'light' ? <MoonIcon className="w-6 h-6" /> : <SunIcon className="w-6 h-6 text-yellow-400" />}
              <span className="ml-4 font-medium">
                Modo {theme === 'light' ? 'Oscuro' : 'Claro'}
              </span>
            </button>
        </div>
    </div>
  );
  
  return (
    <>
      <div className="md:hidden">
        <MobileTopBar onMenuClick={() => setSidebarOpen(true)} />
         {/* Overlay */}
        <div onClick={() => setSidebarOpen(false)} className={`fixed inset-0 bg-black/50 z-40 transition-opacity ${isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}></div>
        {/* Barra lateral móvil */}
        <aside className={`fixed top-0 left-0 h-full w-64 bg-white dark:bg-slate-800 z-50 shadow-lg transform transition-transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          {sidebarContent}
        </aside>
      </div>
      
      {/* Barra lateral de escritorio */}
      <aside className="hidden md:block fixed top-0 left-0 h-full w-64 bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-slate-700 z-20">
        {sidebarContent}
      </aside>
    </>
  );
};

export default Navigation;