// The single door to data. Screens never import mockData directly.
// Later, replace the body of each function with an expo-sqlite query
// and keep the same return shape.
import * as mock from './mockData';
import { PREVIEW_STATE } from '../constants/app';

function respond(data, emptyValue) {
  if (PREVIEW_STATE === 'loading') return new Promise(() => {});
  if (PREVIEW_STATE === 'error') return Promise.reject(new Error('Database read failed'));
  return Promise.resolve(PREVIEW_STATE === 'empty' ? emptyValue : data);
}

export const getHabits = () => respond(mock.habits, []);
export const getChallenges = () => respond(mock.challenges, []);
export const getProgress = () => respond(mock.progress, null);
export const getMissedHabit = () => respond(mock.missedHabit, null);
