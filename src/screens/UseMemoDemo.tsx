import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

// useMemo is a React Hook that memoizes (caches) the result of a calculation and only recalculates 
// it when its dependencies change

const expensiveCalculation = (num: number) => {
  const start = performance.now();

  let result = 0;
  for (let i = 0; i < 100000000; i++) {
    result += num;
  }

  const end = performance.now();
  const timeTaken = (end - start).toFixed(2);

  console.log(`🔥 Expensive calculation took ${timeTaken} ms`);

  return { result, timeTaken };
};

const UseMemoMeetingDemo = () => {
  const [count, setCount] = useState(0);
  const [number, setNumber] = useState(5);
  const [useMemoEnabled, setUseMemoEnabled] = useState(true);

  console.log('🔄 Component Re-rendered');

  const memoizedData = useMemo(() => {
    if (!useMemoEnabled) return null;
    return expensiveCalculation(number);
  }, [number, useMemoEnabled]);

  const normalData = !useMemoEnabled
    ? expensiveCalculation(number)
    : null;

  const data = useMemoEnabled ? memoizedData : normalData;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>useMemo Performance Demo</Text>

      <Text style={styles.result}>
        Result: {data?.result}
      </Text>

      <Text style={styles.time}>
        Time Taken: {data?.timeTaken} ms
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setCount(count + 1)}
      >
        <Text style={styles.buttonText}>
          Unrelated State (Count): {count}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setNumber(number + 1)}
      >
        <Text style={styles.buttonText}>
          Change Number: {number}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.button,
          { backgroundColor: useMemoEnabled ? '#2ecc71' : '#e74c3c' },
        ]}
        onPress={() => setUseMemoEnabled(!useMemoEnabled)}
      >
        <Text style={styles.buttonText}>
          {useMemoEnabled
            ? 'Switch to WITHOUT useMemo'
            : 'Switch to WITH useMemo'}
        </Text>
      </TouchableOpacity>

      <Text style={styles.note}>
        Open console to see calculation time.
      </Text>
    </SafeAreaView>
  );
};

export default UseMemoMeetingDemo;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  result: {
    fontSize: 18,
  },
  time: {
    fontSize: 16,
    marginBottom: 20,
    color: 'gray',
  },
  button: {
    backgroundColor: '#333',
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
  },
  note: {
    marginTop: 20,
    fontSize: 14,
    color: '#555',
  },
});
