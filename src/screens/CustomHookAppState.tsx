import React, { useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  AppState,
  AppStateStatus
} from 'react-native';

// Custom Hook: useAppState
function useAppState() {
  const [appState, setAppState] = useState<AppStateStatus>(AppState.currentState);
  const [history, setHistory] = useState<string[]>([]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      const timestamp = new Date().toLocaleTimeString();
      setHistory((prev) => [`${timestamp}: ${nextAppState}`, ...prev].slice(0, 10));
      setAppState(nextAppState);
    });

    return () => {
      subscription.remove();
    };
  }, []);

  return { appState, history };
}

const CustomHookAppState: React.FC = () => {
  const { appState, history } = useAppState();

  const getStateColor = (state: AppStateStatus) => {
    switch (state) {
      case 'active':
        return '#4CAF50';
      case 'background':
        return '#FF9800';
      case 'inactive':
        return '#9E9E9E';
      default:
        return '#2196F3';
    }
  };

  const getStateEmoji = (state: AppStateStatus) => {
    switch (state) {
      case 'active':
        return '✅';
      case 'background':
        return '🔙';
      case 'inactive':
        return '⏸️';
      default:
        return '❓';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Custom Hook: App State</Text>
        <Text style={styles.subtitle}>Track App Foreground/Background</Text>

        {/* Explanation */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎯 Purpose</Text>
          <Text style={styles.description}>
            Custom hook to track whether the app is in the foreground (active),
            background, or inactive state. Useful for pausing/resuming operations.
          </Text>
        </View>

        {/* Current Status */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Current App State</Text>
          
          <View style={[styles.stateCard, { borderColor: getStateColor(appState) }]}>
            <Text style={styles.stateEmoji}>{getStateEmoji(appState)}</Text>
            <Text style={[styles.stateText, { color: getStateColor(appState) }]}>
              {appState.toUpperCase()}
            </Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              💡 Try switching to another app and coming back to see the state change!
            </Text>
          </View>
        </View>

        {/* State History */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>State Change History</Text>
          {history.length > 0 ? (
            <View style={styles.historyContainer}>
              {history.map((entry, index) => (
                <View key={index} style={styles.historyItem}>
                  <View style={styles.historyDot} />
                  <Text style={styles.historyText}>{entry}</Text>
                </View>
              ))}
            </View>
          ) : (
            <Text style={styles.emptyText}>
              No state changes yet. Switch apps to see history.
            </Text>
          )}
        </View>

        {/* Hook Implementation */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hook Implementation</Text>
          
          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              {`// customHooks.ts\n`}
              import {'{'} AppState, AppStateStatus {'}'} from 'react-native';
{'\n\n'}
              export function useAppState() {'{'}
{'\n'}  const [appState, setAppState] = useState&lt;AppStateStatus&gt;(
{'\n'}    AppState.currentState
{'\n'}  );
{'\n\n'}
              {'  '}useEffect(() =&gt; {'{'}
{'\n'}    const subscription = AppState.addEventListener(
{'\n'}      'change',
{'\n'}      (nextAppState) =&gt; {'{'}
{'\n'}        setAppState(nextAppState);
{'\n'}      {'}'}
{'\n'}    );
{'\n\n'}
              {'    '}return () =&gt; subscription.remove();
{'\n'}  {'}'}, []);
{'\n\n'}
              {'  '}return appState;
{'\n'}
              {'}'}
            </Text>
          </View>
        </View>

        {/* Usage */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Usage in Component</Text>
          
          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              import {'{'} useAppState {'}'} from './hooks';
{'\n\n'}
              function MyComponent() {'{'}
{'\n'}  const appState = useAppState();
{'\n\n'}
              {'  '}useEffect(() =&gt; {'{'}
{'\n'}    if (appState === 'active') {'{'}
{'\n'}      {`// Resume operations\n`}
              {'      '}console.log('App is active');
{'\n'}    {'}'} else if (appState === 'background') {'{'}
{'\n'}      {`// Pause operations\n`}
              {'      '}console.log('App is in background');
{'\n'}    {'}'}
{'\n'}  {'}'}, [appState]);
{'\n\n'}
              {'  '}return &lt;Text&gt;State: {'{'}appState{'}'}&lt;/Text&gt;;
{'\n'}
              {'}'}
            </Text>
          </View>
        </View>

        {/* App States */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App State Values</Text>
          
          <View style={styles.stateBox}>
            <Text style={styles.stateBoxTitle}>✅ active</Text>
            <Text style={styles.stateBoxText}>
              App is running in the foreground
            </Text>
          </View>

          <View style={styles.stateBox}>
            <Text style={styles.stateBoxTitle}>🔙 background</Text>
            <Text style={styles.stateBoxText}>
              App is running in the background (user switched apps)
            </Text>
          </View>

          <View style={styles.stateBox}>
            <Text style={styles.stateBoxTitle}>⏸️ inactive (iOS only)</Text>
            <Text style={styles.stateBoxText}>
              Transitioning between foreground/background or in a multitasking view
            </Text>
          </View>
        </View>

        {/* Use Cases */}
        <View style={[styles.section, styles.successSection]}>
          <Text style={styles.sectionTitle}>💡 Use Cases</Text>
          <Text style={styles.bulletPoint}>
            • Pause/resume video or audio playback
          </Text>
          <Text style={styles.bulletPoint}>
            • Stop/start animations when app is inactive
          </Text>
          <Text style={styles.bulletPoint}>
            • Refresh data when app comes to foreground
          </Text>
          <Text style={styles.bulletPoint}>
            • Save state when app goes to background
          </Text>
          <Text style={styles.bulletPoint}>
            • Disconnect/reconnect websockets
          </Text>
          <Text style={styles.bulletPoint}>
            • Pause timers or location tracking
          </Text>
        </View>

        {/* Example Integration */}
        <View style={[styles.section, styles.infoSection]}>
          <Text style={styles.sectionTitle}>Example: Auto-refresh</Text>
          
          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              function DataScreen() {'{'}
{'\n'}  const appState = useAppState();
{'\n'}  const [data, setData] = useState(null);
{'\n\n'}
              {'  '}useEffect(() =&gt; {'{'}
{'\n'}    if (appState === 'active') {'{'}
{'\n'}      {`// Fetch fresh data when app becomes active\n`}
              {'      '}fetchData().then(setData);
{'\n'}    {'}'}
{'\n'}  {'}'}, [appState]);
{'\n\n'}
              {'  '}return &lt;DataDisplay data={'{'}data{'}'} /&gt;;
{'\n'}
              {'}'}
            </Text>
          </View>
        </View>

        {/* Best Practices */}
        <View style={[styles.section, styles.warningSection]}>
          <Text style={styles.sectionTitle}>✅ Best Practices</Text>
          <Text style={styles.bulletPoint}>
            • Always clean up event listeners
          </Text>
          <Text style={styles.bulletPoint}>
            • Handle all three states appropriately
          </Text>
          <Text style={styles.bulletPoint}>
            • Use for app-wide lifecycle management
          </Text>
          <Text style={styles.bulletPoint}>
            • Test on both iOS and Android
          </Text>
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
  stateCard: {
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#F5F7FA',
    borderWidth: 3,
    marginVertical: 12,
  },
  stateEmoji: {
    fontSize: 48,
    marginBottom: 8,
  },
  stateText: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  infoBox: {
    backgroundColor: '#E3F2FD',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  infoText: {
    fontSize: 13,
    color: '#1976D2',
  },
  historyContainer: {
    marginTop: 8,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F7FA',
  },
  historyDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E67E22',
    marginRight: 12,
  },
  historyText: {
    fontSize: 13,
    color: '#2C3E50',
  },
  emptyText: {
    fontSize: 14,
    color: '#7F8C8D',
    fontStyle: 'italic',
    textAlign: 'center',
    paddingVertical: 16,
  },
  stateBox: {
    backgroundColor: '#F5F7FA',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  stateBoxTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 4,
  },
  stateBoxText: {
    fontSize: 12,
    color: '#7F8C8D',
  },
  codeBlock: {
    backgroundColor: '#2C3E50',
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  codeText: {
    fontFamily: 'Courier',
    fontSize: 11,
    color: '#ECF0F1',
    lineHeight: 16,
  },
  successSection: {
    backgroundColor: '#E8F5E9',
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  warningSection: {
    backgroundColor: '#FFF3E0',
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  infoSection: {
    backgroundColor: '#E3F2FD',
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  bulletPoint: {
    fontSize: 14,
    color: '#2C3E50',
    marginBottom: 6,
    paddingLeft: 8,
  },
});

export default CustomHookAppState;
