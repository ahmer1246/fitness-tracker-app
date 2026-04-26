// app/(tabs)/add.jsx
import React, { useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { saveCustomExercise } from '../../storage/storage';
import { useRouter } from 'expo-router';

export default function AddExerciseScreen() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const router = useRouter();

  const handleSubmit = async () => {
    if (!name.trim()) {
      Alert.alert('Validation', 'Exercise name is required.');
      return;
    }

    const newExercise = {
      id: Date.now().toString(),
      name: name.trim(),
      description: description.trim() || 'No description provided.',
      image: image.trim() || 'https://via.placeholder.com/200',
    };

    await saveCustomExercise(newExercise);
    Alert.alert('Success', 'Exercise added!');
    router.back();
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Exercise Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
      />
      <TextInput
        style={styles.input}
        placeholder="Image URL (optional)"
        value={image}
        onChangeText={setImage}
      />
      <Button title="Add Exercise" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 16, borderRadius: 8 },
});