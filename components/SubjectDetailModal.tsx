import React, { useState, useCallback } from 'react';
import { Subject } from '../types';
import { CloseIcon } from './icons/CloseIcon';
import { getStudyTips } from '../services/geminiService';

interface SubjectDetailModalProps {
  subject: Subject;
  onClose: () => void;
}

const SubjectDetailModal: React.FC<SubjectDetailModalProps> = ({ subject, onClose }) => {
  const [topic, setTopic] = useState('');
  const [studyTips, setStudyTips] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGetStudyTips = useCallback(async () => {
    if (!topic.trim()) {
      setStudyTips("Por favor, ingresa un tema para obtener consejos de estudio.");
      return;
    }
    setIsLoading(true);
    setStudyTips('');
    const tips = await getStudyTips(subject.name, topic);
    setStudyTips(tips.replace(/\*/g, '•'));
    setIsLoading(false);
  }, [topic, subject.name]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col">
        <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-slate-700 flex justify-between items-center">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{subject.name}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 transition-colors">
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
          <div>
            <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-200 mb-2">Profesor(a)</h3>
            <p className="text-gray-600 dark:text-gray-300">{subject.professor}</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-200 mb-2">Descripción</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{subject.description}</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-200 mb-2">Horario</h3>
            <ul className="space-y-2">
              {subject.schedule.map((session, index) => (
                <li key={index} className="flex items-center text-gray-600 dark:text-gray-300">
                  <span className="font-medium w-24 sm:w-28 flex-shrink-0">{session.day}</span>
                  <span>{session.startTime} - {session.endTime} @ {session.location}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="pt-4 border-t border-gray-200 dark:border-slate-700">
            <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-200 mb-2">Asistente de Estudio Gemini</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              Ingresa un tema de esta materia para obtener consejos de estudio con IA.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Ej: 'Campos Vectoriales'"
                className="flex-grow p-2 border border-gray-300 dark:border-slate-600 rounded-md bg-gray-50 dark:bg-slate-700 focus:ring-blue-500 focus:border-blue-500"
                disabled={isLoading}
              />
              <button
                onClick={handleGetStudyTips}
                disabled={isLoading}
                className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generando...
                  </>
                ) : (
                  'Obtener Consejos'
                )}
              </button>
            </div>
            {studyTips && (
              <div className="mt-4 p-4 bg-gray-100 dark:bg-slate-700 rounded-md">
                <p className="text-gray-800 dark:text-gray-200 whitespace-pre-wrap">{studyTips}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubjectDetailModal;