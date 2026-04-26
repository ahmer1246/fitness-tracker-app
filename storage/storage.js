// storage/storage.js
import AsyncStorage from '@react-native-async-storage/async-storage';   // ✅ correct import

const STORAGE_KEY = '@custom_exercises';

export const saveCustomExercise = async (exercise) => {
  try {
    const existing = await loadCustomExercises();
    const updated = [...existing, exercise];
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Failed to save exercise.', error);
  }
};

export const loadCustomExercises = async () => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data != null ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to load exercises.', error);
    return [];
  }
};