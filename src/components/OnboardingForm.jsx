import React, { useState } from 'react';
import { CalendarDays, BookOpen, Plus, Trash2, ArrowRight } from 'lucide-react';
import './OnboardingForm.css';

export default function OnboardingForm({ onSubmit }) {
  const [examName, setExamName] = useState('');
  const [examDate, setExamDate] = useState('');
  const [currentTopic, setCurrentTopic] = useState('');
  const [topics, setTopics] = useState([]);

  const handleAddTopic = (e) => {
    e.preventDefault();
    if (currentTopic.trim() !== '') {
      setTopics([...topics, currentTopic.trim()]);
      setCurrentTopic('');
    }
  };

  const removeTopic = (index) => {
    setTopics(topics.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (examName && examDate && topics.length > 0) {
      onSubmit({ examName, examDate, topics });
    } else {
      alert("Please fill all details and add at least one topic.");
    }
  };

  return (
    <div className="onboarding-container animate-fade-in">
      <div className="glass-panel form-card">
        <h1 className="gradient-text title">Smart Study Planner</h1>
        <p className="subtitle">Let's create your perfect study schedule.</p>

        <div className="input-group">
          <label><BookOpen size={18} /> Exam Name</label>
          <input 
            type="text" 
            placeholder="e.g. Final Exams, SATs" 
            value={examName}
            onChange={(e) => setExamName(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label><CalendarDays size={18} /> Exam Date</label>
          <input 
            type="date" 
            value={examDate}
            onChange={(e) => setExamDate(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>📚 Syllabus Topics</label>
          <form onSubmit={handleAddTopic} className="topic-input-wrapper">
            <input 
              type="text" 
              placeholder="e.g. Linear Algebra Chapter 1" 
              value={currentTopic}
              onChange={(e) => setCurrentTopic(e.target.value)}
            />
            <button type="submit" className="add-btn"><Plus size={20} /></button>
          </form>
        </div>

        {topics.length > 0 && (
          <div className="topics-list">
            {topics.map((topic, i) => (
              <div key={i} className="topic-chip animate-fade-in">
                <span>{topic}</span>
                <button onClick={() => removeTopic(i)} className="delete-btn"><Trash2 size={14} /></button>
              </div>
            ))}
          </div>
        )}

        <button 
          className="generate-btn" 
          onClick={handleSubmit}
          disabled={!examName || !examDate || topics.length === 0}
        >
          Generate Study Plan <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
