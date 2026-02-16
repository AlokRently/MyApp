import React, { useState, useCallback, memo, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';


const getRandomColor = () => {
  const colors = ['#FFE4E1', '#E6E6FA', '#E0FFFF', '#FFFACD', '#F5F5DC'];
  return colors[Math.floor(Math.random() * colors.length)];
};


const Child = memo(
  ({ label, onPress }: { label: string; onPress: () => void }) => {
    const renderCount = useRef(0);
    renderCount.current += 1;

    // Change UI every render (to show flicker clearly)
    const backgroundColor = getRandomColor();
    const randomHeight = 90 + Math.floor(Math.random() * 20);

    return (
      <View
        style={[
          styles.childBox,
          { backgroundColor, height: randomHeight },
        ]}
      >
        <Text style={styles.label}>{label}</Text>

        <Text style={styles.render}>
          Child Renders: {renderCount.current}
        </Text>

        <TouchableOpacity style={styles.buttonSmall} onPress={onPress}>
          <Text style={styles.buttonText}>Click</Text>
        </TouchableOpacity>
      </View>
    );
  }
);

Child.displayName = 'Child';


const UseCallbackDemo = () => {
  const [count, setCount] = useState(0);
  const [parentState, setParentState] = useState(0);

  const parentRender = useRef(0);
  parentRender.current += 1;

  const withoutCallback = () => {
    console.log('New function each render');
  };

  const withCallback = useCallback(() => {
    console.log('Stable function');
  }, []);

  const withDependency = useCallback(() => {
    console.log('Count:', count);
  }, [count]);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>useCallback + React.memo Demo</Text>

      <View style={styles.section}>
        <Text>Parent Renders: {parentRender.current}</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setParentState(prev => prev + 1)}
        >
          <Text style={styles.buttonText}>Re-render Parent</Text>
        </TouchableOpacity>

        <Text style={styles.note}>
          Clicking this re-renders the parent.
        </Text>
      </View>

      <View style={styles.row}>
        <View style={[styles.section, styles.red]}>
          <Text style={styles.sectionTitle}>
            React.memo Only
          </Text>

          <Child
            label="Without useCallback"
            onPress={withoutCallback}
          />
        </View>

        <View style={[styles.section, styles.green]}>
          <Text style={styles.sectionTitle}>
            React.memo + useCallback
          </Text>

          <Child
            label="With useCallback"
            onPress={withCallback}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Dependency Example
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setCount(prev => prev + 1)}
        >
          <Text style={styles.buttonText}>
            Change Count: {count}
          </Text>
        </TouchableOpacity>

        <Child
          label="With Dependency"
          onPress={withDependency}
        />
      </View>

      {/* Key Points */}
      <View style={[styles.section, styles.info]}>
        <Text>• React.memo compares props.</Text>
        <Text>• New function = new reference.</Text>
        <Text>• Parent re-render creates new function.</Text>
        <Text>• useCallback keeps reference stable.</Text>
        <Text>• Dependency change recreates function.</Text>
      </View>
    </SafeAreaView>
  );
};

export default UseCallbackDemo;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F4F6F8',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  section: {
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 6,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    backgroundColor: '#F39C12',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonSmall: {
    backgroundColor: '#3498DB',
    padding: 6,
    borderRadius: 4,
    alignItems: 'center',
    marginTop: 6,
  },
  buttonText: {
    color: '#FFF',
    fontWeight: '600',
  },
  childBox: {
    padding: 10,
    borderRadius: 6,
    marginTop: 8,
    justifyContent: 'center',
  },
  label: {
    fontSize: 12,
    color: '#333',
  },
  render: {
    fontWeight: 'bold',
    marginVertical: 4,
    color: '#E67E22',
  },
  red: {
    borderWidth: 2,
    borderColor: '#E74C3C',
    flex: 1,
  },
  green: {
    borderWidth: 2,
    borderColor: '#2ECC71',
    flex: 1,
  },
  note: {
    fontSize: 12,
    marginTop: 6,
    color: '#777',
  },
  info: {
    backgroundColor: '#E3F2FD',
  },
});
