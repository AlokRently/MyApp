import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Switch,
} from 'react-native';

const ConditionalHookDemo: React.FC = () => {
  const [showWrongExample, setShowWrongExample] = useState(false);
  const [showCorrectExample, setShowCorrectExample] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Conditional Hook Demo</Text>
        <Text style={styles.subtitle}>Rules of Hooks Violation</Text>

        <View style={[styles.section, styles.warningSection]}>
          <Text style={styles.sectionTitle}>Rules of Hooks</Text>
          <Text style={styles.rule}>1. Only call hooks at the top level</Text>
          <Text style={styles.rule}>2. Do not call hooks inside conditions</Text>
          <Text style={styles.rule}>3. Do not call hooks inside loops</Text>
          <Text style={styles.rule}>4. Do not call hooks inside nested functions</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>WRONG: Conditional Hook Call</Text>
          <Text style={styles.description}>
            This will cause "Rendered fewer hooks than expected" error
          </Text>

          <View style={styles.codeBlock}>
            <Text style={[styles.codeText, styles.errorCode]}>
              const MyComponent = () =&gt; {'{'}
{'\n'}  const [count, setCount] = useState(0);
{'\n'}
{'\n'}  if (count &gt; 5) {'{'}
{'\n'}    const [error, setError] = useState(''); {'// ❌ WRONG!'}
{'\n'}  {'}'}
{'\n'}
{'\n'}  return &lt;View&gt;...&lt;/View&gt;;
{'\n'}{'}'};
            </Text>
          </View>

          <View style={styles.switchContainer}>
            <Text style={styles.switchLabel}>Try Wrong Example (Will Crash)</Text>
            <Switch
              value={showWrongExample}
              onValueChange={setShowWrongExample}
              trackColor={{ false: '#ccc', true: '#E74C3C' }}
              thumbColor={showWrongExample ? '#C0392B' : '#f4f3f4'}
            />
          </View>

          {showWrongExample && <WrongComponent />}
        </View>

        <View style={[styles.section, styles.successSection]}>
          <Text style={styles.sectionTitle}>CORRECT: Hook at Top Level</Text>
          <Text style={styles.description}>
            Always declare hooks at the top, use conditions inside
          </Text>

          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              const MyComponent = () =&gt; {'{'}
{'\n'}  const [count, setCount] = useState(0);
{'\n'}  const [error, setError] = useState(''); {'// ✅ Always declared!'}
{'\n'}
{'\n'}  if (count &gt; 5) {'{'}
{'\n'}    setError('Too high'); {'// ✅ Use it conditionally'}
{'\n'}  {'}'}
{'\n'}
{'\n'}  return &lt;View&gt;...&lt;/View&gt;;
{'\n'}{'}'};
            </Text>
          </View>

          <View style={styles.switchContainer}>
            <Text style={styles.switchLabel}>Try Correct Example</Text>
            <Switch
              value={showCorrectExample}
              onValueChange={setShowCorrectExample}
              trackColor={{ false: '#ccc', true: '#27AE60' }}
              thumbColor={showCorrectExample ? '#229954' : '#f4f3f4'}
            />
          </View>

          {showCorrectExample && <CorrectComponent />}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>More Examples</Text>

          <View style={styles.exampleBox}>
            <Text style={styles.exampleTitle}>❌ Wrong: Hook in Loop</Text>
            <View style={styles.codeBlock}>
              <Text style={[styles.codeText, styles.errorCode]}>
                items.map(item =&gt; {'{'}
{'\n'}  const [selected, setSelected] = useState(false);
{'\n'}  {'// ❌ Hook inside loop!'}
{'\n'}{'}'});
              </Text>
            </View>
          </View>

          <View style={styles.exampleBox}>
            <Text style={styles.exampleTitle}>✅ Correct: Hook Outside Loop</Text>
            <View style={styles.codeBlock}>
              <Text style={styles.codeText}>
                const [selected, setSelected] = useState({'{'}{'}'});
{'\n'}items.map(item =&gt; {'{'}
{'\n'}  {'// ✅ Use state from outside'}
{'\n'}  const isSelected = selected[item.id];
{'\n'}{'}'});
              </Text>
            </View>
          </View>

          <View style={styles.exampleBox}>
            <Text style={styles.exampleTitle}>❌ Wrong: Hook in Callback</Text>
            <View style={styles.codeBlock}>
              <Text style={[styles.codeText, styles.errorCode]}>
                const handleClick = () =&gt; {'{'}
{'\n'}  const [loading, setLoading] = useState(false);
{'\n'}  {'// ❌ Hook inside function!'}
{'\n'}{'}'};
              </Text>
            </View>
          </View>

          <View style={styles.exampleBox}>
            <Text style={styles.exampleTitle}>✅ Correct: Hook at Top</Text>
            <View style={styles.codeBlock}>
              <Text style={styles.codeText}>
                const [loading, setLoading] = useState(false);
{'\n'}const handleClick = () =&gt; {'{'}
{'\n'}  setLoading(true); {'// ✅ Use it inside'}
{'\n'}{'}'};
              </Text>
            </View>
          </View>
        </View>

        <View style={[styles.section, styles.infoSection]}>
          <Text style={styles.infoTitle}>Why This Rule Exists</Text>
          <Text style={styles.infoText}>
            React relies on the order of hook calls to preserve state between renders.
            Conditional hooks break this order, causing state to become mismatched.
          </Text>
          <Text style={styles.infoText} style={{ marginTop: 8 }}>
            Always call hooks in the same order on every render.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const WrongComponent: React.FC = () => {
  const [count, setCount] = useState(0);

  if (count > 5) {
    const [errorMessage] = useState('Count is too high!');
  }

  return (
    <View style={styles.demoBox}>
      <Text style={styles.demoTitle}>Wrong Example Running</Text>
      <Text style={styles.demoText}>Count: {count}</Text>
      <TouchableOpacity
        style={[styles.button, styles.dangerButton]}
        onPress={() => setCount(count + 1)}
      >
        <Text style={styles.buttonText}>Increment (Will crash at 6)</Text>
      </TouchableOpacity>
      <Text style={styles.warningText}>
        When count reaches 6, the conditional hook will be called and crash the app!
      </Text>
    </View>
  );
};

const CorrectComponent: React.FC = () => {
  const [count, setCount] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');

  React.useEffect(() => {
    if (count > 5) {
      setErrorMessage('Count is too high!');
    } else {
      setErrorMessage('');
    }
  }, [count]);

  return (
    <View style={[styles.demoBox, styles.successBox]}>
      <Text style={styles.demoTitle}>Correct Example Running</Text>
      <Text style={styles.demoText}>Count: {count}</Text>
      
      {errorMessage && (
        <View style={styles.errorBadge}>
          <Text style={styles.errorBadgeText}>{errorMessage}</Text>
        </View>
      )}

      <TouchableOpacity
        style={[styles.button, styles.successButton]}
        onPress={() => setCount(count + 1)}
      >
        <Text style={styles.buttonText}>Increment (Safe)</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={[styles.button, styles.resetButton]}
        onPress={() => setCount(0)}
      >
        <Text style={styles.buttonText}>Reset</Text>
      </TouchableOpacity>

      <Text style={styles.successText}>
        Hook is always called at top level. Conditions are inside the component logic.
      </Text>
    </View>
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
  infoSection: {
    backgroundColor: '#E3F2FD',
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: '#7F8C8D',
    marginBottom: 12,
  },
  rule: {
    fontSize: 14,
    color: '#E65100',
    marginBottom: 6,
    paddingLeft: 8,
  },
  codeBlock: {
    backgroundColor: '#2C3E50',
    padding: 12,
    borderRadius: 8,
    marginVertical: 12,
  },
  codeText: {
    fontFamily: 'Courier',
    fontSize: 11,
    color: '#ECF0F1',
    lineHeight: 16,
  },
  errorCode: {
    color: '#FFCDD2',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    padding: 12,
    backgroundColor: '#F5F7FA',
    borderRadius: 8,
  },
  switchLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E50',
  },
  demoBox: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#FFF3E0',
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#FF9800',
  },
  successBox: {
    backgroundColor: '#E8F5E9',
    borderColor: '#4CAF50',
  },
  demoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 12,
  },
  demoText: {
    fontSize: 18,
    color: '#2C3E50',
    marginBottom: 12,
  },
  button: {
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  dangerButton: {
    backgroundColor: '#E74C3C',
  },
  successButton: {
    backgroundColor: '#27AE60',
  },
  resetButton: {
    backgroundColor: '#95A5A6',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  warningText: {
    fontSize: 12,
    color: '#E65100',
    fontStyle: 'italic',
    marginTop: 8,
  },
  successText: {
    fontSize: 12,
    color: '#2E7D32',
    fontStyle: 'italic',
    marginTop: 8,
  },
  errorBadge: {
    backgroundColor: '#FFCDD2',
    padding: 10,
    borderRadius: 6,
    marginBottom: 12,
  },
  errorBadgeText: {
    color: '#C62828',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  exampleBox: {
    marginBottom: 16,
  },
  exampleTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 8,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1565C0',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#1976D2',
    lineHeight: 20,
  },
});

export default ConditionalHookDemo;
