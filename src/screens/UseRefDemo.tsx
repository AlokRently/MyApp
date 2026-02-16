import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  TextInput,
  Animated,
} from 'react-native';

const UseRefDemo: React.FC = () => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  // ✅ useRef for DOM/Component reference
  const inputRef = useRef<TextInput>(null);

  // ✅ useRef for mutable value (doesn't cause re-render)
  const renderCount = useRef(0);
  const previousCount = useRef<number | undefined>(undefined);

  // ✅ useRef for timer IDs
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [timer, setTimer] = useState(0);

  // ✅ useRef for animation
  const fadeAnim = useRef(new Animated.Value(1)).current;

  // Update render count (doesn't trigger re-render)
  renderCount.current += 1;

  // Example: Focus input
  const focusInput = () => {
    inputRef.current?.focus();
  };

  // Example: Clear input
  const clearInput = () => {
    setText('');
    inputRef.current?.clear();
  };

  // Example: Start/Stop timer
  const startTimer = () => {
    if (!intervalRef.current) {
      intervalRef.current = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 100);
      setIsRunning(true);
    }
  };

  const stopTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
      setIsRunning(false);
    }
  };

  const resetTimer = () => {
    stopTimer();
    setTimer(0);
  };

  // Example: Track previous value
  React.useEffect(() => {
    previousCount.current = count;
  }, [count]);

  // Example: Fade animation
  const triggerFade = () => {
    // Fade out
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
      // Fade in
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>useRef Demo</Text>
        <Text style={styles.subtitle}>Persistent References Without Re-renders</Text>

        {/* Explanation */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎯 Purpose</Text>
          <Text style={styles.description}>
            useRef returns a mutable ref object whose .current property persists across renders.
            Updating .current doesn't trigger re-renders.
          </Text>
        </View>

        {/* Render Count Example */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>1. Tracking Render Count</Text>
          <Text style={styles.description}>
            Ref updates don't cause re-renders
          </Text>

          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              This component has rendered: <Text style={styles.highlight}>{renderCount.current}</Text> times
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.button, styles.buttonPrimary]}
            onPress={() => setCount((prev) => prev + 1)}
          >
            <Text style={styles.buttonText}>Trigger Re-render: {count}</Text>
          </TouchableOpacity>

          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              const renderCount = useRef(0);{'\n'}
              renderCount.current += 1;  // No re-render!
{'\n\n'}
              {`// Unlike useState:\n`}
              const [count, setCount] = useState(0);{'\n'}
              setCount(count + 1);  // Triggers re-render
            </Text>
          </View>
        </View>

        {/* TextInput Reference */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>2. Component Reference</Text>
          <Text style={styles.description}>
            Access component methods programmatically
          </Text>

          <TextInput
            ref={inputRef}
            style={styles.input}
            placeholder="Type something..."
            value={text}
            onChangeText={setText}
          />

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.button, styles.buttonSuccess, styles.flexButton]}
              onPress={focusInput}
            >
              <Text style={styles.buttonText}>📝 Focus</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.buttonWarning, styles.flexButton]}
              onPress={clearInput}
            >
              <Text style={styles.buttonText}>🗑️ Clear</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              const inputRef = useRef&lt;TextInput&gt;(null);
{'\n\n'}
              &lt;TextInput ref={'{inputRef}'} /&gt;
{'\n\n'}
              inputRef.current?.focus();{'\n'}
              inputRef.current?.clear();
            </Text>
          </View>
        </View>

        {/* Timer with Ref */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>3. Storing Timer IDs</Text>
          <Text style={styles.description}>
            Keep references to intervals/timeouts
          </Text>

          <View style={styles.timerDisplay}>
            <Text style={styles.timerText}>{(timer / 10).toFixed(1)}s</Text>
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.button, styles.buttonSuccess, styles.flexButton]}
              onPress={startTimer}
              disabled={isRunning}
            >
              <Text style={styles.buttonText}>▶️ Start</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.buttonWarning, styles.flexButton]}
              onPress={stopTimer}
              disabled={!isRunning}
            >
              <Text style={styles.buttonText}>⏸️ Stop</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.buttonDanger, styles.flexButton]}
              onPress={resetTimer}
            >
              <Text style={styles.buttonText}>🔄 Reset</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              const intervalRef = useRef&lt;NodeJS.Timeout | null&gt;(null);
{'\n\n'}
              const start = () =&gt; {'{'}
{'\n'}  intervalRef.current = setInterval(() =&gt; {'{'}
{'\n'}    setTimer(prev =&gt; prev + 1);
{'\n'}  {'}'}, 100);
{'\n'}{'}'};
{'\n\n'}
              const stop = () =&gt; {'{'}
{'\n'}  clearInterval(intervalRef.current);
{'\n'}{'}'};
            </Text>
          </View>
        </View>

        {/* Previous Value */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>4. Tracking Previous Value</Text>
          <Text style={styles.description}>
            Store previous state value
          </Text>

          <View style={styles.valueContainer}>
            <View style={styles.valueBox}>
              <Text style={styles.valueLabel}>Current</Text>
              <Text style={styles.valueText}>{count}</Text>
            </View>
            <Text style={styles.arrow}>→</Text>
            <View style={styles.valueBox}>
              <Text style={styles.valueLabel}>Previous</Text>
              <Text style={styles.valueText}>{previousCount.current ?? '-'}</Text>
            </View>
          </View>

          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              const previousValue = useRef();
{'\n\n'}
              useEffect(() =&gt; {'{'}
{'\n'}  previousValue.current = value;
{'\n'}{'}'}, [value]);
            </Text>
          </View>
        </View>

        {/* Animation Example */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>5. Animation Values</Text>
          <Text style={styles.description}>
            Store Animated values
          </Text>

          <Animated.View style={[styles.animatedBox, { opacity: fadeAnim }]}>
            <Text style={styles.animatedText}>Animated Box</Text>
          </Animated.View>

          <TouchableOpacity
            style={[styles.button, styles.buttonPrimary]}
            onPress={triggerFade}
          >
            <Text style={styles.buttonText}>✨ Trigger Animation</Text>
          </TouchableOpacity>

          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              const fadeAnim = useRef(new Animated.Value(1)).current;
{'\n\n'}
              Animated.timing(fadeAnim, {'{'}
{'\n'}  toValue: 0,
{'\n'}  duration: 500,
{'\n'}{'}'}).start();
            </Text>
          </View>
        </View>

        {/* useRef vs useState */}
        <View style={[styles.section, styles.infoSection]}>
          <Text style={styles.sectionTitle}>🔄 useRef vs useState</Text>
          
          <View style={styles.comparisonTable}>
            <View style={styles.comparisonRow}>
              <Text style={styles.comparisonHeader}>Feature</Text>
              <Text style={styles.comparisonHeader}>useRef</Text>
              <Text style={styles.comparisonHeader}>useState</Text>
            </View>
            <View style={styles.comparisonRow}>
              <Text style={styles.comparisonCell}>Triggers re-render</Text>
              <Text style={styles.comparisonCell}>❌ No</Text>
              <Text style={styles.comparisonCell}>✅ Yes</Text>
            </View>
            <View style={styles.comparisonRow}>
              <Text style={styles.comparisonCell}>Mutable</Text>
              <Text style={styles.comparisonCell}>✅ Yes</Text>
              <Text style={styles.comparisonCell}>❌ No</Text>
            </View>
            <View style={styles.comparisonRow}>
              <Text style={styles.comparisonCell}>Persists</Text>
              <Text style={styles.comparisonCell}>✅ Yes</Text>
              <Text style={styles.comparisonCell}>✅ Yes</Text>
            </View>
          </View>
        </View>

        {/* When to Use */}
        <View style={[styles.section, styles.warningSection]}>
          <Text style={styles.sectionTitle}>💡 When to Use useRef</Text>
          <Text style={styles.bulletPoint}>✅ Accessing DOM/component methods</Text>
          <Text style={styles.bulletPoint}>✅ Storing mutable values (timer IDs, subscriptions)</Text>
          <Text style={styles.bulletPoint}>✅ Tracking previous values</Text>
          <Text style={styles.bulletPoint}>✅ Animation references</Text>
          <Text style={styles.bulletPoint}>❌ Don't use for values that affect rendering</Text>
          <Text style={styles.bulletPoint}>❌ Use useState for UI state instead</Text>
        </View>

        {/* Best Practices */}
        <View style={[styles.section, styles.successSection]}>
          <Text style={styles.sectionTitle}>✅ Best Practices</Text>
          <Text style={styles.bulletPoint}>• Use for non-rendering state</Text>
          <Text style={styles.bulletPoint}>• Access via .current property</Text>
          <Text style={styles.bulletPoint}>• Don't call hooks conditionally</Text>
          <Text style={styles.bulletPoint}>• Clean up timers/subscriptions in useEffect</Text>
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
    color: '#2C3E50',
  },
  highlight: {
    fontWeight: 'bold',
    color: '#E74C3C',
    fontSize: 18,
  },
  input: {
    backgroundColor: '#F5F7FA',
    borderWidth: 1,
    borderColor: '#E1E8ED',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 8,
  },
  button: {
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 8,
  },
  flexButton: {
    flex: 1,
  },
  buttonPrimary: {
    backgroundColor: '#E74C3C',
  },
  buttonSuccess: {
    backgroundColor: '#1ABC9C',
  },
  buttonWarning: {
    backgroundColor: '#F39C12',
  },
  buttonDanger: {
    backgroundColor: '#E74C3C',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  timerDisplay: {
    backgroundColor: '#FFE6E6',
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 12,
    borderWidth: 2,
    borderColor: '#E74C3C',
  },
  timerText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#E74C3C',
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12,
  },
  valueBox: {
    backgroundColor: '#F5F7FA',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    minWidth: 100,
  },
  valueLabel: {
    fontSize: 12,
    color: '#7F8C8D',
    marginBottom: 4,
  },
  valueText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#E74C3C',
  },
  arrow: {
    fontSize: 24,
    color: '#7F8C8D',
    marginHorizontal: 12,
  },
  animatedBox: {
    backgroundColor: '#E74C3C',
    padding: 32,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 12,
  },
  animatedText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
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
  infoSection: {
    backgroundColor: '#E3F2FD',
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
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
  comparisonTable: {
    marginTop: 8,
  },
  comparisonRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E1E8ED',
    paddingVertical: 8,
  },
  comparisonHeader: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: '#2C3E50',
  },
  comparisonCell: {
    flex: 1,
    fontSize: 12,
    color: '#7F8C8D',
  },
  bulletPoint: {
    fontSize: 14,
    color: '#2C3E50',
    marginBottom: 6,
    paddingLeft: 8,
  },
});

export default UseRefDemo;
