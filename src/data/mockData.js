// Placeholder records shaped like the future SQLite rows.
export const habits = [
  { id: 1, name: 'Morning workout', tinyVersion: 'Do one pushup', streak: 12, freezesLeft: 2, doneToday: true },
  { id: 2, name: 'Read 20 pages', tinyVersion: 'Read one page', streak: 5, freezesLeft: 3, doneToday: false },
  { id: 3, name: 'Study React Native', tinyVersion: 'Open the notes for 2 minutes', streak: 8, freezesLeft: 1, doneToday: false },
];

export const challenges = [
  { id: 1, habitName: 'Morning workout', length: 21, day: 12, status: 'running' },
  { id: 2, habitName: 'Read 20 pages', length: 7, day: 7, status: 'complete' },
];

export const progress = {
  bestStreak: 12,
  freezesUsed: 3,
  streaks: [
    { habitId: 1, name: 'Morning workout', streak: 12, week: ['done', 'done', 'freeze', 'done', 'done', 'done', 'done'] },
    { habitId: 2, name: 'Read 20 pages', streak: 5, week: ['done', 'missed', 'done', 'done', 'done', 'done', 'today'] },
    { habitId: 3, name: 'Study React Native', streak: 8, week: ['done', 'done', 'done', 'freeze', 'done', 'done', 'today'] },
  ],
  missReasons: [
    { reason: 'Busy', count: 4 },
    { reason: 'Tired', count: 3 },
    { reason: 'Forgot', count: 2 },
    { reason: 'Unmotivated', count: 1 },
  ],
};

export const missedHabit = { habitId: 2, name: 'Read 20 pages', daysMissed: 2 };
