import React from 'react';
import { format } from 'date-fns';
import { CheckCircle2, Circle, AlertCircle, Sparkles } from 'lucide-react';
import './Dashboard.css';

export default function Dashboard({ examData, scheduleData, onUpdate }) {
  const { schedule, totalDays, learningDays, revisionDays } = scheduleData;

  const toggleDayCompletion = (index) => {
    const newSchedule = [...schedule];
    newSchedule[index].completed = !newSchedule[index].completed;
    onUpdate(newSchedule);
  };

  const completedDays = schedule.filter(d => d.completed).length;
  const progressPercent = Math.round((completedDays / schedule.length) * 100);

  return (
    <div className="dashboard-container animate-fade-in">
      <header className="dash-header">
        <div>
          <h1 className="gradient-text">{examData.examName}</h1>
          <p className="subtitle">Target Date: {format(new Date(examData.examDate), 'MMMM do, yyyy')}</p>
        </div>
        <div className="glass-panel stats-panel">
          <div className="stat-box">
            <span className="stat-label">Total Days</span>
            <span className="stat-value">{totalDays}</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">Revision</span>
            <span className="stat-value">{revisionDays}</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">Progress</span>
            <span className="stat-value gradient-text">{progressPercent}%</span>
          </div>
        </div>
      </header>

      <div className="progress-bar-container glass-panel">
        <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
      </div>

      <div className="schedule-grid">
        {schedule.map((day, index) => (
          <div 
            key={index} 
            className={`glass-panel day-card ${day.completed ? 'completed' : ''} ${day.isRevision ? 'revision' : ''}`}
            onClick={() => toggleDayCompletion(index)}
          >
            <div className="day-card-header">
              <span className="day-label">Day {day.dayIndex}</span>
              <span className="date-label">{format(day.date, 'MMM d')}</span>
              {day.completed ? <CheckCircle2 className="check-icon done" /> : <Circle className="check-icon" />}
            </div>
            
            <div className="day-content">
              {day.isRevision ? (
                <div className="revision-content">
                  <Sparkles size={20} className="rev-icon" />
                  <p>Revision Day!</p>
                  <span>Review past topics</span>
                </div>
              ) : (
                <ul className="topic-list">
                  {day.topics.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                  {day.topics.length === 0 && <span className="rest-day">Rest / Buffer Day</span>}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
