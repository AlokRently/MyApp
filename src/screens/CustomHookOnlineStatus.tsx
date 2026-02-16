import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';

// Note: This demo simulates online status
// Install @react-native-community/netinfo for real implementation
// npm install @react-native-community/netinfo

// Simulated custom hook
function useOnlineStatus() {
  const [isOnline] = React.useState(true);
  const [connectionType] = React.useState('wifi');
  
  return { isOnline, connectionType };
}

const CustomHookOnlineStatus: React.FC = () => {
  const { isOnline, connectionType } = useOnlineStatus();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Custom Hook: Online Status</Text>
        <Text style={styles.subtitle}>Network Connectivity Tracking</Text>

        {/* Explanation */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎯 Purpose</Text>
          <Text style={styles.description}>
            Custom hook to track the device's network connectivity status.
            Reusable across multiple components.
          </Text>
        </View>

        {/* Status Display */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Current Status</Text>
          
          <View style={[styles.statusCard, isOnline ? styles.online : styles.offline]}>
            <Text style={styles.statusIcon}>{isOnline ? '📶' : '📵'}</Text>
            <Text style={styles.statusText}>
              {isOnline ? 'Online' : 'Offline'}
            </Text>
            {isOnline && (
              <Text style={styles.connectionType}>
                Connection: {connectionType}
              </Text>
            )}
          </View>
        </View>

        {/* Hook Implementation */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hook Implementation</Text>
          
          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              {`// customHooks.ts\n`}
              import {'{'} NetInfo {'}'} from '@react-native-community/netinfo';
{'\n\n'}
              export function useOnlineStatus() {'{'}
{'\n'}  const [isOnline, setIsOnline] = useState(true);
{'\n'}  const [type, setType] = useState('unknown');
{'\n\n'}
              {'  '}useEffect(() =&gt; {'{'}
{'\n'}    const unsubscribe = NetInfo.addEventListener(state =&gt; {'{'}
{'\n'}      setIsOnline(state.isConnected ?? false);
{'\n'}      setType(state.type || 'unknown');
{'\n'}    {'}'});
{'\n\n'}
              {'    '}return () =&gt; unsubscribe();
{'\n'}  {'}'}, []);
{'\n\n'}
              {'  '}return {'{'} isOnline, connectionType: type {'}'};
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
              import {'{'} useOnlineStatus {'}'} from './hooks';
{'\n\n'}
              function MyComponent() {'{'}
{'\n'}  const {'{'} isOnline, connectionType {'}'} = useOnlineStatus();
{'\n\n'}
              {'  '}return (
{'\n'}    &lt;View&gt;
{'\n'}      &lt;Text&gt;
{'\n'}        {'{'}{isOnline ? 'Online' : 'Offline'}{'}'}
{'\n'}      &lt;/Text&gt;
{'\n'}      {'{'}isOnline && (
{'\n'}        &lt;Text&gt;Type: {'{'}connectionType{'}'}&lt;/Text&gt;
{'\n'}      ){'}'}
{'\n'}    &lt;/View&gt;
{'\n'}  );
{'\n'}
              {'}'}
            </Text>
          </View>
        </View>

        {/* Benefits */}
        <View style={[styles.section, styles.successSection]}>
          <Text style={styles.sectionTitle}>✅ Benefits</Text>
          <Text style={styles.bulletPoint}>• Reusable across components</Text>
          <Text style={styles.bulletPoint}>• Encapsulates complex logic</Text>
          <Text style={styles.bulletPoint}>• Single source of truth</Text>
          <Text style={styles.bulletPoint}>• Easy to test independently</Text>
          <Text style={styles.bulletPoint}>• Clean component code</Text>
        </View>

        {/* Rules */}
        <View style={[styles.section, styles.warningSection]}>
          <Text style={styles.sectionTitle}>⚠️ Rules for Custom Hooks</Text>
          <Text style={styles.bulletPoint}>• Must start with "use"</Text>
          <Text style={styles.bulletPoint}>• Can call other hooks</Text>
          <Text style={styles.bulletPoint}>• Called at top level only</Text>
          <Text style={styles.bulletPoint}>• Can accept parameters</Text>
          <Text style={styles.bulletPoint}>• Can return any value</Text>
        </View>

        {/* Use Cases */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Common Use Cases</Text>
          
          <View style={styles.useCaseBox}>
            <Text style={styles.useCaseTitle}>🔌 Network Status</Text>
            <Text style={styles.useCaseText}>Track online/offline state</Text>
          </View>

          <View style={styles.useCaseBox}>
            <Text style={styles.useCaseTitle}>📱 Screen Dimensions</Text>
            <Text style={styles.useCaseText}>Responsive layout handling</Text>
          </View>

          <View style={styles.useCaseBox}>
            <Text style={styles.useCaseTitle}>🎨 Theme Management</Text>
            <Text style={styles.useCaseText}>Dark/light mode switching</Text>
          </View>

          <View style={styles.useCaseBox}>
            <Text style={styles.useCaseTitle}>🔐 Authentication</Text>
            <Text style={styles.useCaseText}>User auth state management</Text>
          </View>
        </View>

        {/* Installation Note */}
        <View style={[styles.section, styles.infoSection]}>
          <Text style={styles.sectionTitle}>📦 Installation</Text>
          <Text style={styles.description}>
            To use real network detection:
          </Text>
          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              npm install @react-native-community/netinfo
            </Text>
          </View>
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
  statusCard: {
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 12,
  },
  online: {
    backgroundColor: '#E8F5E9',
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  offline: {
    backgroundColor: '#FFEBEE',
    borderWidth: 2,
    borderColor: '#F44336',
  },
  statusIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  statusText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  connectionType: {
    fontSize: 14,
    color: '#7F8C8D',
    marginTop: 4,
    textTransform: 'capitalize',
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
  useCaseBox: {
    backgroundColor: '#F5F7FA',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#3498DB',
  },
  useCaseTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 4,
  },
  useCaseText: {
    fontSize: 12,
    color: '#7F8C8D',
  },
});

export default CustomHookOnlineStatus;
