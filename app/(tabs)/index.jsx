import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, StatusBar, RefreshControl } from 'react-native';
import defaultExercises from '../../constants/exercises';
import { loadCustomExercises } from '../../storage/storage';
import ExerciseItem from '../../components/ExerciseItem';

export default function HomeScreen() {
  const [exercises, setExercises] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadExercises();
  }, []);

  const loadExercises = async () => {
    const custom = await loadCustomExercises();
    // Default aur Custom ko merge karke set karna
    setExercises([...defaultExercises, ...custom]);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadExercises();
    setRefreshing(false);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Welcome Back!</Text>
        <Text style={styles.subtitle}>Let's smash your goals today</Text>
      </View>

      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ExerciseItem item={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        // Refresh feature taake user naye exercises dekh sake pull karke
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#6200EE']} />
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>No exercises found. Add some!</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F8F9FB', // Modern light background
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
    backgroundColor: '#F8F9FB',
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1A1A1A',
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 100, // Bottom tab bar ke liye space
    paddingTop: 10,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    color: '#999',
    fontSize: 16,
  }
});