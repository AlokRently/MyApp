import React, {
  useState,
  useLayoutEffect,
  useEffect,
  useRef,
} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';

const UseLayoutEffectDemo: React.FC = () => {
  const [show, setShow] = useState(true);
  const [color, setColor] = useState('#4A90E2');

  const boxRef = useRef<View>(null);

  const renderStartTime = useRef(0);

  const [render, setRender] = useState(true);

  renderStartTime.current = performance.now();

  console.log(
    '🔵 Render at:',
    renderStartTime.current.toFixed(3),
    'ms'
  );

  useLayoutEffect(() => {
    const layoutTime = performance.now();
    const diff = layoutTime - renderStartTime.current;

    if (boxRef.current) {
      boxRef.current.measure((x, y, width, height) => {
        console.log('🟣 useLayoutEffect');
        console.log('Executed at:', layoutTime.toFixed(3), 'ms');
        console.log(
          'Time from render:',
          diff.toFixed(3),
          'ms'
        );
        console.log('Width:', width);
        console.log('--------------------------');
      });
    }
  }, [show, color]);


  useEffect(() => {
    const effectTime = performance.now();
    const diff = effectTime - renderStartTime.current;

    if (boxRef.current) {
      boxRef.current.measure((x, y, width, height) => {
        console.log('🟢 useEffect');
        console.log('Executed at:', effectTime.toFixed(3), 'ms');
        console.log(
          'Time from render:',
          diff.toFixed(3),
          'ms'
        );
        console.log('Width:', width);
        console.log('--------------------------');
      });
    }
  }, [show, color]);

  const toggleBox = () => {
    setShow(prev => !prev);
  };

  const randomColor = () => {
    const colors = [
      '#4A90E2',
      '#50C878',
      '#F39C12',
      '#9B59B6',
      '#E74C3C',
      '#1ABC9C',
    ];
    const index = Math.floor(Math.random() * colors.length);
    setColor(colors[index]);
  };

  if (!render) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>
          Unmounted Component
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => setRender(true)}
        >
          <Text style={styles.buttonText}>
            Remount Component
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>
          useLayoutEffect vs useEffect
        </Text>

        <Text style={styles.subtitle}>
          Open console to see timing difference
        </Text>

        {show && (
          <View
            ref={boxRef}
            style={[styles.box, { backgroundColor: color }]}
          >
            <Text style={styles.boxText}>
              Measured Box
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.button}
          onPress={toggleBox}
        >
          <Text style={styles.buttonText}>
            Toggle Box
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.secondary]}
          onPress={randomColor}
        >
          <Text style={styles.buttonText}>
            Change Color
          </Text>
        </TouchableOpacity>

                <TouchableOpacity
          style={styles.button}
          onPress={() => setRender(false)}
        >
          <Text style={styles.buttonText}>
            Unmount Component
          </Text>
        </TouchableOpacity>

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            🟣 useLayoutEffect → synchronous
          </Text>
          <Text style={styles.infoText}>
            🟢 useEffect → asynchronous
          </Text>
          <Text style={styles.infoText}>
            Check console for exact timing difference
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default UseLayoutEffectDemo;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F8',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  box: {
    padding: 40,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  boxText: {
    fontSize: 18,
    color: '#FFF',
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#1ABC9C',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  secondary: {
    backgroundColor: '#9B59B6',
  },
  buttonText: {
    color: '#FFF',
    fontWeight: '600',
  },
  infoBox: {
    marginTop: 20,
    backgroundColor: '#E3F2FD',
    padding: 12,
    borderRadius: 8,
  },
  infoText: {
    fontSize: 14,
    marginBottom: 6,
  },
});
