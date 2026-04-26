import { useLocalSearchParams, Stack } from 'expo-router';
import { View, Text, Image, StyleSheet, Dimensions } from 'react-native'; // Dimensions import kiya
import { useState, useEffect } from 'react';
import defaultExercises from '../../constants/exercises';
import { loadCustomExercises } from '../../storage/storage';

// Screen ki width nikalne ke liye
const { width } = Dimensions.get('window');

export default function ExerciseDetailScreen() {
  const { id } = useLocalSearchParams();
  const [exercise, setExercise] = useState(null);

  useEffect(() => {
    loadExercise();
  }, [id]);

  const loadExercise = async () => {
    const custom = await loadCustomExercises();
    const allExercises = [...defaultExercises, ...custom];
    const found = allExercises.find(e => e.id === id);
    setExercise(found);
  };

  if (!exercise) return <View style={styles.center}><Text>Loading...</Text></View>;

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: exercise.name }} />
      
      {exercise.image && (
        <View style={styles.imageWrapper}>
          <Image 
            source={{ uri: exercise.image }} 
            style={styles.image}
            // resizeMode="contain" image ko poora dikhayega bina kate (best for diagrams)
            // resizeMode="cover" image se poora area fill karega (thodi kat sakti hai)
            resizeMode="contain" 
          />
        </View>
      )}

      <View style={styles.textContainer}>
        <Text style={styles.name}>{exercise.name}</Text>
        <Text style={styles.description}>{exercise.description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff' 
  },
  center: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  imageWrapper: {
    width: width, // Poori screen width
    height: 300, // Fixed height image area ke liye
    backgroundColor: '#f9f9f9', // Background agar image choti ho
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  image: { 
    width: '100%', // Wrapper ki 100% width
    height: '100%', // Wrapper ki 100% height
  },
  textContainer: {
    padding: 20,
    alignItems: 'center',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  description: { 
    fontSize: 16, 
    textAlign: 'center', 
    lineHeight: 24, // Reading asaan banane ke liye
    color: '#666',
  },
});