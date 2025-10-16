import React from 'react';
import { Subject, Announcement, DayOfWeek } from '../types';
import { MOCK_ANNOUNCEMENTS } from '../constants';

interface SubjectCardProps {
  subject: Subject;
  onSelect: (subject: Subject) => void;
}

const SubjectCard: React.FC<SubjectCardProps> = ({ subject, onSelect }) => (
  <div
    onClick={() => onSelect(subject)}
    className={`p-4 rounded-lg border cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${subject.color}`}
  >
    <h3 className="font-bold text-lg">{subject.name}</h3>
    <p className="text-sm opacity-90">{subject.professor}</p>
  </div>
);

const AnnouncementCard: React.FC<{ announcement: Announcement }> = ({ announcement }) => (
  <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-gray-200 dark:border-slate-700 shadow-sm">
    <div className="flex justify-between items-start">
        <div>
            <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">{announcement.subjectName}</p>
            <h4 className="font-bold text-md text-gray-800 dark:text-gray-100">{announcement.title}</h4>
        </div>
        <span className="text-xs text-gray-500 dark:text-gray-400 flex-shrink-0 ml-2">{announcement.date}</span>
    </div>
    <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{announcement.content}</p>
  </div>
);


interface DashboardProps {
  subjects: Subject[];
  onSelectSubject: (subject: Subject) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ subjects, onSelectSubject }) => {
    const todayString = new Date().toLocaleDateString('es-ES', { weekday: 'long' });
    const today = (todayString.charAt(0).toUpperCase() + todayString.slice(1)) as DayOfWeek;
    
    const todaysClasses = subjects
        .flatMap(subject => subject.schedule.map(s => ({ ...s, subjectName: subject.name, color: subject.color })))
        .filter(session => session.day === today)
        .sort((a, b) => a.startTime.localeCompare(b.startTime));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Panel</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">¡Bienvenido de nuevo! Esto es lo que sucede hoy.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Horario de Hoy ({today})</h2>
            <div className="space-y-4">
                {todaysClasses.length > 0 ? (
                    todaysClasses.map((session, index) => (
                        <div key={index} className={`flex items-center p-3 sm:p-4 rounded-lg border-l-4 ${session.color}`}>
                            <div className="w-20 sm:w-24 text-center">
                                <p className="font-bold text-sm sm:text-base">{session.startTime}</p>
                                <p className="text-xs sm:text-sm">a {session.endTime}</p>
                            </div>
                            <div className="ml-4 flex-1">
                                <p className="font-semibold">{session.subjectName}</p>
                                <p className="text-sm opacity-80">{session.location}</p>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg text-center border border-dashed border-gray-300 dark:border-slate-600">
                        <p className="text-gray-500 dark:text-gray-400">No hay clases programadas para hoy. ¡Disfruta tu día libre!</p>
                    </div>
                )}
            </div>

            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 pt-4">Tus Materias</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {subjects.map(subject => (
                    <SubjectCard key={subject.id} subject={subject} onSelect={onSelectSubject} />
                ))}
            </div>
        </div>
        
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Anuncios Recientes</h2>
          <div className="space-y-4">
            {MOCK_ANNOUNCEMENTS.map(announcement => (
              <AnnouncementCard key={announcement.id} announcement={announcement} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;