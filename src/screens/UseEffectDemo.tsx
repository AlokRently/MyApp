import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';

const UseEffectDemo: React.FC = () => {
  // Example 1: Runs once on mount
  const [mountTime, setMountTime] = useState('');

  // Example 2: Timer with cleanup
  const [seconds, setSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // Example 3: Dependency array
  const [count, setCount] = useState(0);
  const [lastUpdate, setLastUpdate] = useState('');

  // Example 4: Data fetching simulation
  const [data, setData] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // ✅ Correct: Runs once on mount (empty dependency array)
  useEffect(() => {
    const time = new Date().toLocaleTimeString();
    setMountTime(time);
    console.log('Component mounted at:', time);
    
    // Cleanup function (runs on unmount)
    return () => {
      console.log('Component will unmount');
    };
  }, []); // Empty array = run once

  // ✅ Correct: Timer with cleanup
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isTimerRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    
    // Cleanup: Clear interval on unmount or when timer stops
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isTimerRunning]); // Re-run when isTimerRunning changes

  // ✅ Correct: Runs when count changes
  useEffect(() => {
    if (count > 0) {
      const time = new Date().toLocaleTimeString();
      setLastUpdate(time);
      console.log('Count updated to:', count);
    }
  }, [count]); // Re-run when count changes

  // Data fetching example
  const fetchData = () => {
    setLoading(true);
    setData(null);
    
    // Simulate API call
    setTimeout(() => {
      setData('Data fetched successfully! 🎉');
      setLoading(false);
    }, 2000);
  };

  const toggleTimer = () => {
    setIsTimerRunning((prev) => !prev);
  };

  const resetTimer = () => {
    setIsTimerRunning(false);
    setSeconds(0);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>useEffect Demo</Text>
        <Text style={styles.subtitle}>Side Effects & Lifecycle Management</Text>

        {/* Example 1: Mount Effect */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>1. Run Once on Mount</Text>
          <Text style={styles.description}>
            ✅ Empty dependency array [] - runs once
          </Text>
          
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>Component mounted at:</Text>
            <Text style={styles.valueText}>{mountTime}</Text>
          </View>

          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              useEffect(() =&gt; {'{'}
{'\n'}  console.log('Mounted');
{'\n'}  return () =&gt; console.log('Unmount');
{'\n'}{'}'}, []); // Empty array
            </Text>
          </View>
        </View>

        {/* Example 2: Timer with Cleanup */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>2. Timer with Cleanup</Text>
          <Text style={styles.description}>
            Demonstrates cleanup function for intervals
          </Text>
          
          <View style={styles.timerDisplay}>
            <Text style={styles.timerText}>{seconds}s</Text>
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.button, isTimerRunning && styles.buttonStop]}
              onPress={toggleTimer}
            >
              <Text style={styles.buttonText}>
                {isTimerRunning ? '⏸ Pause' : '▶ Start'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.buttonReset]}
              onPress={resetTimer}
            >
              <Text style={styles.buttonText}>🔄 Reset</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              useEffect(() =&gt; {'{'}
{'\n'}  const interval = setInterval(() =&gt; {'{'}
{'\n'}    setSeconds(prev =&gt; prev + 1);
{'\n'}  {'}'}, 1000);
{'\n'}  
{'\n'}  return () =&gt; clearInterval(interval);
{'\n'}{'}'}, [isTimerRunning]);
            </Text>
          </View>
        </View>

        {/* Example 3: Dependency Array */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>3. Dependency Array</Text>
          <Text style={styles.description}>
            Effect runs when count changes
          </Text>
          
          <View style={styles.counterContainer}>
            <TouchableOpacity
              style={styles.counterButton}
              onPress={() => setCount((prev) => prev - 1)}
            >
              <Text style={styles.counterButtonText}>-</Text>
            </TouchableOpacity>
            
            <View style={styles.countDisplay}>
              <Text style={styles.countText}>{count}</Text>
            </View>
            
            <TouchableOpacity
              style={styles.counterButton}
              onPress={() => setCount((prev) => prev + 1)}
            >
              <Text style={styles.counterButtonText}>+</Text>
            </TouchableOpacity>
          </View>

          {lastUpdate && (
            <View style={styles.infoBox}>
              <Text style={styles.infoText}>Last updated: {lastUpdate}</Text>
            </View>
          )}

          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              useEffect(() =&gt; {'{'}
{'\n'}  console.log('Count changed:', count);
{'\n'}{'}'}, [count]); // Runs when count changes
            </Text>
          </View>
        </View>

        {/* Example 4: Data Fetching */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>4. Data Fetching Pattern</Text>
          <Text style={styles.description}>
            Common pattern for API calls
          </Text>
          
          <TouchableOpacity
            style={[styles.button, styles.buttonFetch]}
            onPress={fetchData}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Fetching...' : '🌐 Fetch Data'}
            </Text>
          </TouchableOpacity>

          {loading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#4A90E2" />
              <Text style={styles.loadingText}>Loading...</Text>
            </View>
          )}

          {data && (
            <View style={[styles.infoBox, styles.successBox]}>
              <Text style={styles.successText}>{data}</Text>
            </View>
          )}

          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              useEffect(() =&gt; {'{'}
{'\n'}  const fetchData = async () =&gt; {'{'}
{'\n'}    setLoading(true);
{'\n'}    const result = await api.fetch();
{'\n'}    setData(result);
{'\n'}    setLoading(false);
{'\n'}  {'}'};
{'\n'}  fetchData();
{'\n'}{'}'}, []);
            </Text>
          </View>
        </View>

        {/* Common Mistakes */}
        <View style={[styles.section, styles.warningSection]}>
          <Text style={styles.sectionTitle}>❌ Common Mistakes</Text>
          
          <View style={styles.mistakeBox}>
            <Text style={styles.mistakeTitle}>1. Missing Dependency Array:</Text>
            <View style={styles.codeBlock}>
              <Text style={[styles.codeText, styles.errorText]}>
                useEffect(() =&gt; {'{'}
{'\n'}  // Runs on EVERY render
{'\n'}{'}'});  // ❌ Infinite loop risk
              </Text>
            </View>
          </View>

          <View style={styles.mistakeBox}>
            <Text style={styles.mistakeTitle}>2. No Cleanup for Subscriptions:</Text>
            <View style={styles.codeBlock}>
              <Text style={[styles.codeText, styles.errorText]}>
                useEffect(() =&gt; {'{'}
{'\n'}  setInterval(() =&gt; {'{'}...{'}'}, 1000);
{'\n'}  // ❌ Memory leak - no cleanup
{'\n'}{'}'}, []);
              </Text>
            </View>
          </View>
        </View>

        {/* Best Practices */}
        <View style={[styles.section, styles.successSection]}>
          <Text style={styles.sectionTitle}>✅ Best Practices</Text>
          <Text style={styles.bulletPoint}>• Always provide dependency array</Text>
          <Text style={styles.bulletPoint}>• Return cleanup function for subscriptions</Text>
          <Text style={styles.bulletPoint}>• Include all used variables in dependencies</Text>
          <Text style={styles.bulletPoint}>• Use [] for mount-only effects</Text>
          <Text style={styles.bulletPoint}>• Place conditions inside the effect, not outside</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#7F8C8D',
    marginBottom: 20,
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#7F8C8D',
    marginBottom: 12,
  },
  infoBox: {
    backgroundColor: '#F5F7FA',
    padding: 12,
    borderRadius: 8,
    marginVertical: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  valueText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginTop: 4,
  },
  timerDisplay: {
    backgroundColor: '#E3F2FD',
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 12,
    borderWidth: 2,
    borderColor: '#4A90E2',
  },
  timerText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#4A90E2',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  button: {
    flex: 1,
    backgroundColor: '#50C878',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonStop: {
    backgroundColor: '#E67E22',
  },
  buttonReset: {
    backgroundColor: '#95A5A6',
  },
  buttonFetch: {
    backgroundColor: '#4A90E2',
    flex: undefined,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12,
  },
  counterButton: {
    backgroundColor: '#50C878',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterButtonText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  countDisplay: {
    backgroundColor: '#F5F7FA',
    paddingHorizontal: 32,
    paddingVertical: 12,
    marginHorizontal: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#50C878',
  },
  countText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#50C878',
  },
  loadingContainer: {
    alignItems: 'center',
    marginVertical: 16,
  },
  loadingText: {
    marginTop: 8,
    fontSize: 14,
    color: '#7F8C8D',
  },
  successBox: {
    backgroundColor: '#E8F5E9',
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
  successText: {
    fontSize: 14,
    color: '#2E7D32',
    fontWeight: '500',
  },
  codeBlock: {
    backgroundColor: '#2C3E50',
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
  },
  codeText: {
    fontFamily: 'Courier',
    fontSize: 12,
    color: '#ECF0F1',
    lineHeight: 18,
  },
  warningSection: {
    backgroundColor: '#FFF3E0',
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  successSection: {
    backgroundColor: '#E8F5E9',
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  mistakeBox: {
    marginBottom: 12,
  },
  mistakeTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#E65100',
    marginBottom: 8,
  },
  errorText: {
    color: '#FFCDD2',
  },
  bulletPoint: {
    fontSize: 14,
    color: '#2E7D32',
    marginBottom: 6,
    paddingLeft: 8,
  },
});

export default UseEffectDemo;
