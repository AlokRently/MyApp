import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';

const UseEffectBestPracticeDemo: React.FC = () => {
  const [count, setCount] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [runLeak, setRunLeak] = useState(false);
  const [runClean, setRunClean] = useState(false);

  const renderCount = useRef(0);
  renderCount.current++;

  const addLog = (message: string) => {
    setLogs(prev => [message, ...prev.slice(0, 8)]);
  };


  // useEffect(() => {
  //   console.log('Effect without dependency array ran');
  //   addLog('Effect without dependency array ran');
  // });

  useEffect(() => {
    console.log('Effect with [] ran once (Mounted)');
    addLog('Effect with [] ran once');

    return () => {
      console.log('Cleanup from [] effect (Component Unmounted)');
      addLog('Cleanup from [] effect');
    };
  }, []);

  useEffect(() => {
    console.log(`Count changed to ${count}`);
    addLog(`Count changed to ${count}`);
  }, [count]);

  useEffect(() => {
    if (runLeak) {
      console.log('Leak interval started');

      const interval = setInterval(() => {
        console.log('Leaking interval running');
        addLog('Leaking interval running');
      }, 10000);

    }
  }, [runLeak]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;

    if (runClean) {
      console.log('Clean interval started');

      interval = setInterval(() => {
        console.log('Clean interval running');
        addLog('Clean interval running');
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
        console.log('Clean interval stopped (cleanup ran)');
        addLog('Clean interval stopped');
      }
    };
  }, [runClean]);

  useEffect(() => {
    return () => {
      console.log('Component is unmounting');
    };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Text style={styles.title}>useEffect Best Practices</Text>

        <View style={styles.box}>
          <Text>Renders: {renderCount.current}</Text>
        </View>

        <View style={styles.box}>
          <Text style={styles.sectionTitle}>Dependency [count]</Text>

          <View style={styles.row}>
            <TouchableOpacity
              style={styles.button}
              onPress={() => setCount(prev => prev - 1)}
            >
              <Text style={styles.buttonText}>-</Text>
            </TouchableOpacity>

            <Text style={styles.count}>{count}</Text>

            <TouchableOpacity
              style={styles.button}
              onPress={() => setCount(prev => prev + 1)}
            >
              <Text style={styles.buttonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.box}>
          <Text style={styles.sectionTitle}>Wrong: No Cleanup (Leak)</Text>
          <TouchableOpacity
            style={styles.buttonDanger}
            onPress={() => setRunLeak(prev => !prev)}
          >
            <Text style={styles.buttonText}>
              {runLeak ? 'Stop Leak' : 'Start Leak'}
            </Text>
          </TouchableOpacity>
          <Text style={styles.note}>
            Interval continues even after navigating back
          </Text>
        </View>

        <View style={styles.box}>
          <Text style={styles.sectionTitle}>Correct: With Cleanup</Text>
          <TouchableOpacity
            style={styles.buttonSuccess}
            onPress={() => setRunClean(prev => !prev)}
          >
            <Text style={styles.buttonText}>
              {runClean ? 'Stop Clean Timer' : 'Start Clean Timer'}
            </Text>
          </TouchableOpacity>
          <Text style={styles.note}>
            Interval stops properly on unmount
          </Text>
        </View>

        <View style={styles.logBox}>
          <Text style={styles.sectionTitle}>Live Effect Logs</Text>
          {logs.map((log, index) => (
            <Text key={index} style={styles.logText}>
              • {log}
            </Text>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  box: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    elevation: 3,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  count: {
    fontSize: 22,
    fontWeight: 'bold',
    marginHorizontal: 20,
  },
  button: {
    backgroundColor: '#4A90E2',
    padding: 10,
    borderRadius: 6,
  },
  buttonDanger: {
    backgroundColor: '#E74C3C',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonSuccess: {
    backgroundColor: '#27AE60',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  note: {
    fontSize: 12,
    marginTop: 8,
    color: '#555',
  },
  logBox: {
    backgroundColor: '#2C3E50',
    padding: 16,
    borderRadius: 8,
  },
  logText: {
    color: '#ECF0F1',
    fontSize: 12,
    marginBottom: 4,
  },
});

export default UseEffectBestPracticeDemo;
