import React, { useState } from 'react';
import OnboardingForm from './components/OnboardingForm';
import Dashboard from './components/Dashboard';
import AIChatbot from './components/AIChatbot';
import { generateSchedule } from './utils/ScheduleLogic';

function App() {
  const [examData, setExamData] = useState(null);
  const [scheduleData, setScheduleData] = useState(null);

  const handleGenerate = (data) => {
    const { examName, examDate, topics } = data;
    const result = generateSchedule(topics, examDate);
    
    if (result.error) {
      alert(result.error);
      return;
    }
    
    setExamData({ examName, examDate, topics });
    setScheduleData(result);
  };

  const handleUpdateSchedule = (updatedSchedule) => {
    setScheduleData({
      ...scheduleData,
      schedule: updatedSchedule
    });
  };

  return (
    <div className="app-layout">
      {!scheduleData ? (
        <OnboardingForm onSubmit={handleGenerate} />
      ) : (
        <React.Fragment>
          <Dashboard 
            examData={examData} 
            scheduleData={scheduleData} 
            onUpdate={handleUpdateSchedule}
          />
          <AIChatbot />
        </React.Fragment>
      )}
    </div>
  );
}

export default App;
