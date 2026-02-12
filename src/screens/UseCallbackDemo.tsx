import React, { useState, useCallback, memo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';

// Child component with memo to demonstrate re-render prevention
const ChildComponent = memo(({ onPress, label }: { onPress: () => void; label: string }) => {
  const renderCount = React.useRef(0);
  renderCount.current += 1;

  console.log(`${label} rendered ${renderCount.current} times`);

  return (
    <View style={styles.childContainer}>
      <Text style={styles.childLabel}>{label}</Text>
      <Text style={styles.renderCount}>Renders: {renderCount.current}</Text>
      <TouchableOpacity style={styles.childButton} onPress={onPress}>
        <Text style={styles.childButtonText}>Click Me</Text>
      </TouchableOpacity>
    </View>
  );
});

ChildComponent.displayName = 'ChildComponent';

const UseCallbackDemo: React.FC = () => {
  const [count, setCount] = useState(0);
  const [otherState, setOtherState] = useState(0);

  // ❌ Without useCallback: New function reference on every render
  const handleClickWithout = () => {
    console.log('Clicked without useCallback');
  };

  // ✅ With useCallback: Same function reference unless dependencies change
  const handleClickWith = useCallback(() => {
    console.log('Clicked with useCallback');
  }, []); // No dependencies = never changes

  // ✅ useCallback with dependencies
  const handleIncrement = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []); // Uses functional update, no dependencies needed

  // With dependency on count (for demonstration)
  const handleIncrementWithDep = useCallback(() => {
    console.log('Current count:', count);
    setCount(count + 1);
  }, [count]); // Recreated when count changes

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>useCallback Demo</Text>
        <Text style={styles.subtitle}>Memoizing Functions</Text>

        {/* Explanation */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎯 Purpose</Text>
          <Text style={styles.description}>
            useCallback returns a memoized version of a callback function that only changes
            if dependencies change. This prevents unnecessary re-renders of child components.
          </Text>
        </View>

        {/* Visual Demo */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>1. Re-render Prevention</Text>
          <Text style={styles.description}>
            The child with useCallback won't re-render when "Change Other State" is pressed
          </Text>

          <View style={styles.stateContainer}>
            <View style={styles.stateBox}>
              <Text style={styles.stateLabel}>Count:</Text>
              <Text style={styles.stateValue}>{count}</Text>
            </View>
            <View style={styles.stateBox}>
              <Text style={styles.stateLabel}>Other:</Text>
              <Text style={styles.stateValue}>{otherState}</Text>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.button, styles.buttonPrimary]}
            onPress={() => setOtherState((prev) => prev + 1)}
          >
            <Text style={styles.buttonText}>Change Other State</Text>
          </TouchableOpacity>

          <View style={styles.comparisonContainer}>
            <View style={styles.comparisonItem}>
              <Text style={styles.comparisonTitle}>❌ Without useCallback</Text>
              <ChildComponent onPress={handleClickWithout} label="Without Callback" />
              <Text style={styles.note}>Re-renders on every parent render</Text>
            </View>

            <View style={styles.comparisonItem}>
              <Text style={styles.comparisonTitle}>✅ With useCallback</Text>
              <ChildComponent onPress={handleClickWith} label="With Callback" />
              <Text style={styles.note}>Only re-renders when callback changes</Text>
            </View>
          </View>
        </View>

        {/* Code Example */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>2. Basic Usage</Text>
          
          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              // ❌ Without useCallback{'\n'}
              const handleClick = () =&gt; {'{'}
{'\n'}  console.log('Click');
{'\n'}{'}'};  // New function every render
{'\n\n'}
              // ✅ With useCallback{'\n'}
              const handleClick = useCallback(() =&gt; {'{'}
{'\n'}  console.log('Click');
{'\n'}{'}'}, []);  // Same function reference
            </Text>
          </View>
        </View>

        {/* With Dependencies */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>3. With Dependencies</Text>
          <Text style={styles.description}>
            Function recreates when dependencies change
          </Text>

          <TouchableOpacity
            style={[styles.button, styles.buttonSuccess]}
            onPress={handleIncrement}
          >
            <Text style={styles.buttonText}>Increment: {count}</Text>
          </TouchableOpacity>

          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              // Better: Functional update (no dependency){'\n'}
              const increment = useCallback(() =&gt; {'{'}
{'\n'}  setCount(prev =&gt; prev + 1);
{'\n'}{'}'}, []);
{'\n\n'}
              // With dependency on count{'\n'}
              const increment = useCallback(() =&gt; {'{'}
{'\n'}  setCount(count + 1);
{'\n'}{'}'}, [count]);  // Recreates when count changes
            </Text>
          </View>
        </View>

        {/* When to Use */}
        <View style={[styles.section, styles.infoSection]}>
          <Text style={styles.sectionTitle}>💡 When to Use useCallback</Text>
          <Text style={styles.bulletPoint}>
            ✅ Passing callbacks to memoized child components
          </Text>
          <Text style={styles.bulletPoint}>
            ✅ Using callbacks in useEffect dependencies
          </Text>
          <Text style={styles.bulletPoint}>
            ✅ Callbacks used in custom hooks
          </Text>
          <Text style={styles.bulletPoint}>
            ❌ Don't overuse - has its own cost
          </Text>
          <Text style={styles.bulletPoint}>
            ❌ Not needed for event handlers in same component
          </Text>
        </View>

        {/* Common Patterns */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>4. Common Patterns</Text>
          
          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              // Pattern 1: Event handler for child{'\n'}
              const handlePress = useCallback(() =&gt; {'{'}
{'\n'}  doSomething();
{'\n'}{'}'}, []);
{'\n\n'}
              // Pattern 2: With props/state{'\n'}
              const handlePress = useCallback(() =&gt; {'{'}
{'\n'}  api.send(userId, data);
{'\n'}{'}'}, [userId, data]);
{'\n\n'}
              // Pattern 3: In useEffect{'\n'}
              useEffect(() =&gt; {'{'}
{'\n'}  handlePress();
{'\n'}{'}'}, [handlePress]);
            </Text>
          </View>
        </View>

        {/* Best Practices */}
        <View style={[styles.section, styles.successSection]}>
          <Text style={styles.sectionTitle}>✅ Best Practices</Text>
          <Text style={styles.bulletPoint}>• Use with memo() for child components</Text>
          <Text style={styles.bulletPoint}>• Include all used variables in dependencies</Text>
          <Text style={styles.bulletPoint}>• Prefer functional updates to reduce dependencies</Text>
          <Text style={styles.bulletPoint}>• Don't wrap every function - measure first</Text>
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
  stateContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 12,
  },
  stateBox: {
    backgroundColor: '#F5F7FA',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 6,
  },
  stateLabel: {
    fontSize: 12,
    color: '#7F8C8D',
  },
  stateValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F39C12',
    marginTop: 4,
  },
  comparisonContainer: {
    marginTop: 16,
  },
  comparisonItem: {
    marginBottom: 16,
  },
  comparisonTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#2C3E50',
  },
  childContainer: {
    backgroundColor: '#F5F7FA',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E1E8ED',
  },
  childLabel: {
    fontSize: 12,
    color: '#7F8C8D',
    marginBottom: 4,
  },
  renderCount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F39C12',
    marginBottom: 8,
  },
  childButton: {
    backgroundColor: '#F39C12',
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  childButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  note: {
    fontSize: 12,
    color: '#7F8C8D',
    fontStyle: 'italic',
    marginTop: 6,
  },
  button: {
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 8,
  },
  buttonPrimary: {
    backgroundColor: '#F39C12',
  },
  buttonSuccess: {
    backgroundColor: '#50C878',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  codeBlock: {
    backgroundColor: '#2C3E50',
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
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
  successSection: {
    backgroundColor: '#E8F5E9',
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  bulletPoint: {
    fontSize: 14,
    color: '#2C3E50',
    marginBottom: 6,
    paddingLeft: 8,
  },
});

export default UseCallbackDemo;
