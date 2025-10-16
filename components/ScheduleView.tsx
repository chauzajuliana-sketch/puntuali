import React from 'react';
import { Subject, DayOfWeek } from '../types';
import { DAYS_OF_WEEK } from '../constants';

const timeSlots = Array.from({ length: 12 }, (_, i) => `${(i + 8).toString().padStart(2, '0')}:00`);

// Mobile-friendly list view
const MobileScheduleView: React.FC<{ subjects: Subject[] }> = ({ subjects }) => {
  return (
    <div className="space-y-6">
      {DAYS_OF_WEEK.map(day => {
        const dayClasses = subjects
          .flatMap(subject => 
            subject.schedule
              .filter(s => s.day === day)
              .map(s => ({ ...s, subjectName: subject.name, color: subject.color, subjectId: subject.id }))
          )
          .sort((a, b) => a.startTime.localeCompare(b.startTime));

        if (dayClasses.length === 0) {
          return null; // Don't render day if no classes
        }

        return (
          <div key={day}>
            <h2 className="font-bold text-xl text-gray-800 dark:text-gray-200 mb-3 sticky top-0 bg-gray-100 dark:bg-slate-900 py-2">{day}</h2>
            <div className="space-y-3">
              {dayClasses.map((session, index) => (
                <div key={`${session.subjectId}-${index}`} className={`p-4 rounded-lg border-l-4 ${session.color}`}>
                  <div className="flex justify-between items-center">
                    <p className="font-bold">{session.subjectName}</p>
                    <p className="font-semibold text-sm">{session.startTime} - {session.endTime}</p>
                  </div>
                  <p className="text-sm opacity-90 mt-1">{session.location}</p>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Desktop grid view
const DesktopScheduleView: React.FC<{ subjects: Subject[] }> = ({ subjects }) => {
  const getGridPosition = (startTime: string, endTime: string) => {
    const startHour = parseInt(startTime.split(':')[0]);
    const endHour = parseInt(endTime.split(':')[0]);
    const startRow = startHour - 8 + 2;
    const span = Math.max(1, endHour - startHour);
    return { gridRowStart: startRow, gridRowEnd: `span ${span}` };
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md border border-gray-200 dark:border-slate-700 overflow-x-auto">
      <div className="grid grid-cols-6 min-w-[700px]" style={{ gridTemplateRows: `auto repeat(${timeSlots.length}, minmax(60px, 1fr))` }}>
        <div className="sticky top-0 bg-white dark:bg-slate-800 z-10"></div>
        {DAYS_OF_WEEK.map(day => (
          <div key={day} className="text-center font-semibold p-2 border-b border-gray-200 dark:border-slate-600 sticky top-0 bg-white dark:bg-slate-800 z-10">
            {day}
          </div>
        ))}

        {timeSlots.map(time => (
          <React.Fragment key={time}>
            <div className="p-2 text-right text-sm text-gray-500 dark:text-gray-400 border-r border-gray-200 dark:border-slate-600">
              {time}
            </div>
            <div className="col-span-5 grid grid-cols-5">
              {DAYS_OF_WEEK.map(day => (
                  <div key={`${day}-${time}`} className="border-r border-b border-gray-200 dark:border-slate-600 h-full"></div>
              ))}
            </div>
          </React.Fragment>
        ))}

        {subjects.flatMap(subject => 
          subject.schedule.map(session => {
            const { gridRowStart, gridRowEnd } = getGridPosition(session.startTime, session.endTime);
            const dayIndex = DAYS_OF_WEEK.indexOf(session.day) + 2;
            
            return (
              <div 
                key={`${subject.id}-${session.day}-${session.startTime}`}
                className={`p-2 rounded-md m-1 flex flex-col justify-center text-xs overflow-hidden ${subject.color}`}
                style={{ gridColumn: dayIndex, gridRowStart, gridRowEnd }}
              >
                <p className="font-bold">{subject.name}</p>
                <p className="opacity-90">{session.location}</p>
                <p className="opacity-80 mt-1">{session.startTime} - {session.endTime}</p>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};


const ScheduleView: React.FC<{ subjects: Subject[] }> = ({ subjects }) => {
  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6">Horario Semanal Completo</h1>
      
      {/* Mobile View */}
      <div className="md:hidden">
        <MobileScheduleView subjects={subjects} />
      </div>

      {/* Desktop View */}
      <div className="hidden md:block">
        <DesktopScheduleView subjects={subjects} />
      </div>
    </div>
  );
};

export default ScheduleView;