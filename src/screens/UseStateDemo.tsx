import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  SafeAreaView,
} from 'react-native';

const UseStateDemo: React.FC = () => {
  // ✅ Correct: useState at top level
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [toggle, setToggle] = useState(false);

  // ✅ Correct: Functional update (prevents stale state)
  const incrementCorrect = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const decrementCorrect = () => {
    setCount((prevCount) => prevCount - 1);
  };

  // ❌ Incorrect approach (shown for educational purposes)
  // This can cause stale state issues in rapid updates
  const incrementIncorrect = () => {
    setCount(count + 1); // Uses current state directly
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>useState Demo</Text>
        <Text style={styles.subtitle}>Managing Local Component State</Text>

        {/* Counter Example */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>1. Counter with Functional Update</Text>
          <Text style={styles.description}>
            ✅ Using functional update: setCount(prev =&gt; prev + 1)
          </Text>
          
          <View style={styles.counterContainer}>
            <TouchableOpacity
              style={styles.button}
              onPress={decrementCorrect}
            >
              <Text style={styles.buttonText}>-</Text>
            </TouchableOpacity>
            
            <View style={styles.countDisplay}>
              <Text style={styles.countText}>{count}</Text>
            </View>
            
            <TouchableOpacity
              style={styles.button}
              onPress={incrementCorrect}
            >
              <Text style={styles.buttonText}>+</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              const [count, setCount] = useState(0);{'\n'}
              const increment = () =&gt; {'{'}
{'\n'}  setCount(prevCount =&gt; prevCount + 1);
{'\n'}{'}'};
            </Text>
          </View>
        </View>

        {/* Text Input Example */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>2. Text Input State</Text>
          <Text style={styles.description}>
            Controlled input component
          </Text>
          
          <TextInput
            style={styles.input}
            placeholder="Enter your name"
            value={name}
            onChangeText={setName}
          />
          
          {name.length > 0 && (
            <View style={styles.resultBox}>
              <Text style={styles.resultText}>Hello, {name}! 👋</Text>
            </View>
          )}

          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              const [name, setName] = useState('');{'\n'}
              &lt;TextInput{'\n'}
              {'  '}value={'{name}'}
{'\n'}  onChangeText={'{setName}'}
{'\n'}/&gt;
            </Text>
          </View>
        </View>

        {/* Toggle Example */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>3. Boolean Toggle</Text>
          <Text style={styles.description}>
            Simple on/off state management
          </Text>
          
          <TouchableOpacity
            style={[
              styles.toggleButton,
              toggle ? styles.toggleOn : styles.toggleOff,
            ]}
            onPress={() => setToggle((prev) => !prev)}
          >
            <Text style={styles.toggleText}>
              {toggle ? '🔔 Notifications ON' : '🔕 Notifications OFF'}
            </Text>
          </TouchableOpacity>

          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              const [toggle, setToggle] = useState(false);{'\n'}
              onPress={'{() => setToggle(prev => !prev)}'}
            </Text>
          </View>
        </View>

        {/* Common Mistakes */}
        <View style={[styles.section, styles.warningSection]}>
          <Text style={styles.sectionTitle}>❌ Common Mistakes</Text>
          
          <View style={styles.mistakeBox}>
            <Text style={styles.mistakeTitle}>1. Hook in Conditional:</Text>
            <View style={styles.codeBlock}>
              <Text style={[styles.codeText, styles.errorText]}>
                if (condition) {'{'}
{'\n'}  const [state, setState] = useState(0);
{'\n'}{'}'} // ❌ Wrong!
              </Text>
            </View>
          </View>

          <View style={styles.mistakeBox}>
            <Text style={styles.mistakeTitle}>2. Stale State in Updates:</Text>
            <View style={styles.codeBlock}>
              <Text style={[styles.codeText, styles.errorText]}>
                setCount(count + 1); // ❌ Can cause issues
{'\n'}setCount(prev =&gt; prev + 1); // ✅ Better
              </Text>
            </View>
          </View>
        </View>

        {/* Best Practices */}
        <View style={[styles.section, styles.successSection]}>
          <Text style={styles.sectionTitle}>✅ Best Practices</Text>
          <Text style={styles.bulletPoint}>• Call hooks at top level</Text>
          <Text style={styles.bulletPoint}>• Use functional updates for dependencies</Text>
          <Text style={styles.bulletPoint}>• Keep state minimal and derived when possible</Text>
          <Text style={styles.bulletPoint}>• Name state variables descriptively</Text>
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
  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 16,
  },
  button: {
    backgroundColor: '#4A90E2',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
  },
  countDisplay: {
    backgroundColor: '#F5F7FA',
    paddingHorizontal: 40,
    paddingVertical: 16,
    marginHorizontal: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#4A90E2',
  },
  countText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#4A90E2',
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
  resultBox: {
    backgroundColor: '#E8F5E9',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
  resultText: {
    fontSize: 16,
    color: '#2E7D32',
    fontWeight: '500',
  },
  toggleButton: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 12,
  },
  toggleOn: {
    backgroundColor: '#4CAF50',
  },
  toggleOff: {
    backgroundColor: '#9E9E9E',
  },
  toggleText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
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

export default UseStateDemo;
