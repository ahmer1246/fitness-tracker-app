import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';

export default function QuotesScreen() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);
const fetchQuote = async () => {
  setLoading(true);
  try {
    const response = await fetch('https://api.api-ninjas.com/v1/quotes', {
      method: "GET",
      headers: {
        'X-Api-Key': "QHc6ytlXkdHXUAm8U1DwAOyN9RK4SVVVWJzonslW",
        'Content-Type': 'application/json',
      }
    });
    
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    if (data && data.length > 0) {
      setQuote(data[0]); 
    }
  } catch (error) {
    alert("Connection Error: API key check karein ya internet.");
    console.log(error);
  } finally {
    setLoading(false);
  }
};
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Daily Motivation</Text>
      
      {loading ? (
        <ActivityIndicator size="large" color="#6200EE" />
      ) : quote ? (
        <View style={styles.quoteCard}>
          <Text style={styles.quoteText}>“{quote.quote}”</Text>
          <Text style={styles.authorText}>— {quote.author}</Text>
        </View>
      ) : (
        <Text style={styles.errorText}>Couldn't load quote. Try again!</Text>
      )}

      <TouchableOpacity 
        style={styles.button} 
        onPress={fetchQuote} 
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Fetching...' : 'Get New Quote'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    justifyContent: 'center', 
    backgroundColor: '#F9F9F9' 
  },
  header: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    textAlign: 'center', 
    marginBottom: 40, 
    color: '#333' 
  },
  quoteCard: { 
    backgroundColor: '#fff', 
    padding: 25, 
    borderRadius: 15, 
    elevation: 4, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 5,
    marginBottom: 40 
  },
  quoteText: { 
    fontSize: 18, 
    fontStyle: 'italic', 
    textAlign: 'center', 
    color: '#444', 
    lineHeight: 28 
  },
  authorText: { 
    marginTop: 15, 
    fontSize: 16, 
    fontWeight: 'bold', 
    textAlign: 'right', 
    color: '#6200EE' 
  },
  button: { 
    backgroundColor: '#6200EE', 
    padding: 15, 
    borderRadius: 10, 
    alignItems: 'center' 
  },
  buttonText: { 
    color: 'white', 
    fontWeight: 'bold', 
    fontSize: 16 
  },
  errorText: { 
    textAlign: 'center', 
    color: 'red', 
    marginBottom: 20 
  }
});