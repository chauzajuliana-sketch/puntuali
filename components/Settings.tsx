import React, { useState } from 'react';

const SettingsToggle: React.FC<{ label: string, description: string }> = ({ label, description }) => {
    const [isOn, setIsOn] = useState(false);

    return (
        <div className="flex items-center justify-between py-4">
            <div>
                <p className="font-medium text-gray-800 dark:text-gray-200">{label}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>
            </div>
            <button
                onClick={() => setIsOn(!isOn)}
                className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors flex-shrink-0 ${isOn ? 'bg-blue-600' : 'bg-gray-300 dark:bg-slate-600'}`}
            >
                <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${isOn ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
        </div>
    );
};

const Settings: React.FC = () => {
    const [language, setLanguage] = useState('es');
  return (
    <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6">Configuración</h1>
        <div className="max-w-2xl space-y-6">
            <div className="bg-white dark:bg-slate-800 p-4 sm:p-6 rounded-lg shadow-md border border-gray-200 dark:border-slate-700">
                <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">General</h2>
                 <div className="divide-y divide-gray-200 dark:divide-slate-600">
                    <div className="py-4">
                         <label htmlFor="language" className="block font-medium text-gray-800 dark:text-gray-200 mb-2">Idioma</label>
                         <select 
                            id="language" 
                            value={language} 
                            onChange={(e) => setLanguage(e.target.value)}
                            className="w-full p-2 border border-gray-300 dark:border-slate-600 rounded-md bg-gray-50 dark:bg-slate-700 focus:ring-blue-500 focus:border-blue-500"
                        >
                            <option value="es">Español</option>
                            <option value="en">Inglés</option>
                            <option value="fr">Français</option>
                         </select>
                         <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Cambia el idioma de visualización de la aplicación.</p>
                    </div>
                 </div>
            </div>
            <div className="bg-white dark:bg-slate-800 p-4 sm:p-6 rounded-lg shadow-md border border-gray-200 dark:border-slate-700">
                <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Notificaciones y Sincronización</h2>
                <div className="divide-y divide-gray-200 dark:divide-slate-600">
                    <SettingsToggle label="Recordatorios de Clase" description="Recibe una notificación 15 minutos antes de que comience una clase." />
                    <SettingsToggle label="Alertas de Anuncios" description="Recibe notificaciones push para nuevos anuncios." />
                    <SettingsToggle label="Sincronización con Google Calendar" description="Sincroniza automáticamente tu horario con tu Google Calendar." />
                </div>
            </div>
        </div>
    </div>
  );
};

export default Settings;