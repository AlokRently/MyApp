import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

const UseStateDemo: React.FC = () => {
  const [wrongCount, setWrongCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);

// React state is:
// Asynchronous
// Batched

  const handleWrong = () => {
    setWrongCount(wrongCount + 1);
    setWrongCount(wrongCount + 1);
    setWrongCount(wrongCount + 1);
  };

  const handleCorrect = () => {
    setCorrectCount(prev => prev + 1);
    setCorrectCount(prev => prev + 1);
    setCorrectCount(prev => prev + 1);
  };
  // prev = prev+1
  // prev = 0+1 = 1
  // prev = 1+1 = 2
  // prev = 2+1 = 3

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>useState: Wrong vs Correct</Text>

      <View style={styles.box}>
        <Text style={styles.label}>Wrong</Text>
        <Text style={styles.code}>setCount(count + 1)</Text>
        <Text style={styles.count}>{wrongCount}</Text>
        <TouchableOpacity style={styles.buttonWrong} onPress={handleWrong}>
          <Text style={styles.buttonText}>Increment +3</Text>
        </TouchableOpacity>
        <Text style={styles.note}>Adds only 1 due to stale state</Text>
      </View>

      <View style={styles.box}>
        <Text style={styles.label}>Correct</Text>
        <Text style={styles.code}>setCount(prev =&gt; prev + 1)</Text>
        <Text style={styles.count}>{correctCount}</Text>
        <TouchableOpacity style={styles.buttonCorrect} onPress={handleCorrect}>
          <Text style={styles.buttonText}>Increment +3</Text>
        </TouchableOpacity>
        <Text style={styles.note}>Correctly adds 3</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F7FA',
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },
  box: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: 'center',
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
  },
  code: {
    fontSize: 12,
    fontFamily: 'Courier',
    marginBottom: 10,
    color: '#555',
  },
  count: {
    fontSize: 32,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  buttonWrong: {
    backgroundColor: '#E74C3C',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  buttonCorrect: {
    backgroundColor: '#27AE60',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  note: {
    fontSize: 12,
    marginTop: 8,
    color: '#777',
  },
});

export default UseStateDemo;
