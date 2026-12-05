// Preview the missing-data states: 'ready' | 'loading' | 'empty' | 'error'
export const PREVIEW_STATE = 'ready';

export const MONTHLY_FREEZES = 3;
export const CHALLENGE_LENGTHS = [7, 21, 30];

export const MISS_REASONS = [
  { id: 'tired', label: 'Tired', icon: 'moon-outline',
    suggestion: 'Try a new time of day when you usually have more energy.', action: 'Change the time' },
  { id: 'busy', label: 'Busy', icon: 'briefcase-outline',
    suggestion: 'Make the habit smaller so it fits into a full day.', action: 'Shrink the habit' },
  { id: 'forgot', label: 'Forgot', icon: 'help-circle-outline',
    suggestion: 'Link it to something you already do, such as right after breakfast.', action: 'Edit the habit' },
  { id: 'unmotivated', label: 'Unmotivated', icon: 'cloud-outline',
    suggestion: 'Start with only the tiny version for a few days.', action: 'Edit the tiny version' },
];
