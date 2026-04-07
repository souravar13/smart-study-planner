import { differenceInDays, addDays, startOfDay } from 'date-fns';

export function generateSchedule(topics, examDateString) {
  const today = startOfDay(new Date());
  const examDate = startOfDay(new Date(examDateString));
  
  const totalDays = differenceInDays(examDate, today);
  
  if (totalDays <= 0) {
    return { error: 'Exam date must be in the future!' };
  }
  
  if (topics.length === 0) {
    return { error: 'Please add at least one syllabus topic.' };
  }

  // Allocate 20% of days strictly for revision
  let revisionDays = Math.floor(totalDays * 0.2);
  if (totalDays > 3 && revisionDays < 1) revisionDays = 1;
  const learningDays = totalDays - revisionDays;
  
  let schedule = [];
  let topicsCopy = [...topics];
  let topicsPerDay = Math.ceil(topicsCopy.length / Math.max(learningDays, 1));
  
  for (let i = 0; i < totalDays; i++) {
    const currentDay = addDays(today, i);
    const isRevision = i >= learningDays;
    
    let dailyTopics = [];
    if (!isRevision && topicsCopy.length > 0) {
      dailyTopics = topicsCopy.splice(0, topicsPerDay);
    }
    
    schedule.push({
      date: currentDay,
      dayIndex: i + 1,
      isRevision: isRevision,
      topics: dailyTopics,
      completed: false
    });
  }
  
  return { schedule, totalDays, learningDays, revisionDays, error: null };
}
