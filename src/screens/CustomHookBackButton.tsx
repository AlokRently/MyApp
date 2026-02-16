import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  BackHandler,
  TouchableOpacity,
  Platform,
} from 'react-native';

// Custom Hook: useDisableBackButton
function useDisableBackButton() {
  useEffect(() => {
    const handleBackPress = () => {
      // Return true to prevent default back button behavior
      return true;
    };

    const subscription = BackHandler.addEventListener('hardwareBackPress', handleBackPress);

    return () => {
      subscription.remove();
    };
  }, []);
}

const CustomHookBackButton: React.FC = () => {
  const [isDisabled, setIsDisabled] = useState(false);
  const [pressCount, setPressCount] = useState(0);

  // Conditionally use the custom hook
  useEffect(() => {
    if (!isDisabled) return;

    const handleBackPress = () => {
      setPressCount((prev) => prev + 1);
      return true; // Prevent default behavior
    };

    const subscription = BackHandler.addEventListener('hardwareBackPress', handleBackPress);

    return () => {
      subscription.remove();
    };
  }, [isDisabled]);

  const isAndroid = Platform.OS === 'android';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Custom Hook: Back Button</Text>
        <Text style={styles.subtitle}>Disable Android Back Button</Text>

        {!isAndroid && (
          <View style={[styles.section, styles.warningSection]}>
            <Text style={styles.warningTitle}>⚠️ iOS Notice</Text>
            <Text style={styles.description}>
              This feature is Android-specific. iOS doesn't have a hardware back button.
            </Text>
          </View>
        )}

        {/* Explanation */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎯 Purpose</Text>
          <Text style={styles.description}>
            Custom hook to disable or control the Android hardware back button behavior.
            Useful for preventing accidental exits or implementing custom back logic.
          </Text>
        </View>

        {/* Interactive Demo */}
        {isAndroid && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Interactive Demo</Text>
            
            <View style={[styles.statusCard, isDisabled ? styles.disabled : styles.enabled]}>
              <Text style={styles.statusEmoji}>{isDisabled ? '🚫' : '✅'}</Text>
              <Text style={styles.statusText}>
                Back Button is {isDisabled ? 'DISABLED' : 'ENABLED'}
              </Text>
            </View>

            <TouchableOpacity
              style={[styles.button, isDisabled ? styles.buttonEnable : styles.buttonDisable]}
              onPress={() => {
                setIsDisabled((prev) => !prev);
                setPressCount(0);
              }}
            >
              <Text style={styles.buttonText}>
                {isDisabled ? '🔓 Enable Back Button' : '🔒 Disable Back Button'}
              </Text>
            </TouchableOpacity>

            {isDisabled && (
              <View style={styles.infoBox}>
                <Text style={styles.infoText}>
                  Back button pressed: <Text style={styles.highlight}>{pressCount}</Text> times
                </Text>
                <Text style={styles.infoSubtext}>
                  Try pressing the back button now!
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Hook Implementation */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hook Implementation</Text>
          
          <View style={styles.codeBlock}>
<Text style={styles.codeText}>
  {`// customHooks.ts\nimport { BackHandler } from 'react-native';\n\nexport function useDisableBackButton() {\n  useEffect(() => {\n    const handleBackPress = () => {\n      // Return true to block default behavior\n      // Return false to allow default behavior\n      return true;\n    };\n\n    BackHandler.addEventListener(\n      'hardwareBackPress',\n      handleBackPress\n    );\n\n    return () => {\n      BackHandler.removeEventListener(\n        'hardwareBackPress',\n        handleBackPress\n      );\n    };\n  }, []);\n}`}
</Text>
          </View>
        </View>

        {/* Usage */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Usage in Component</Text>
          
          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              import {'{'} useDisableBackButton {'}'} from './hooks';
{'\n\n'}
              function ImportantScreen() {'{'}
{'\n'}  {`// Disable back button on this screen`}{'\n'}
              {'  '}useDisableBackButton();
{'\n\n'}
              {'  '}return (
{'\n'}    &lt;View&gt;
{'\n'}      &lt;Text&gt;Cannot go back!&lt;/Text&gt;
{'\n'}    &lt;/View&gt;
{'\n'}  );
{'\n'}
              {'}'}
            </Text>
          </View>
        </View>

        {/* Custom Back Logic */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Custom Back Logic</Text>
          <Text style={styles.description}>
            Example with confirmation dialog
          </Text>
          
          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              function useConfirmExit() {'{'}
{'\n'}  useEffect(() =&gt; {'{'}
{'\n'}    const handleBackPress = () =&gt; {'{'}
{'\n'}      Alert.alert(
{'\n'}        'Exit App?',
{'\n'}        'Do you want to exit?',
{'\n'}        [
{'\n'}          {'{'} text: 'Cancel', onPress: () =&gt; {'{}'} {'}'},
{'\n'}          {'{'} text: 'Exit', onPress: () =&gt; BackHandler.exitApp() {'}'}
{'\n'}        ]
{'\n'}      );
{'\n'}      return true;  // Prevent default
{'\n'}    {'}'};
{'\n\n'}
              {'    '}BackHandler.addEventListener('hardwareBackPress', handleBackPress);
{'\n'}    return () =&gt; BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
{'\n'}  {'}'}, []);
{'\n'}
              {'}'}
            </Text>
          </View>
        </View>

        {/* Use Cases */}
        <View style={[styles.section, styles.successSection]}>
          <Text style={styles.sectionTitle}>💡 Use Cases</Text>
          <Text style={styles.bulletPoint}>
            • Prevent accidental exit from important screens
          </Text>
          <Text style={styles.bulletPoint}>
            • Show confirmation dialog before exiting
          </Text>
          <Text style={styles.bulletPoint}>
            • Implement custom navigation logic
          </Text>
          <Text style={styles.bulletPoint}>
            • Block back button during critical operations
          </Text>
          <Text style={styles.bulletPoint}>
            • Handle unsaved changes warnings
          </Text>
        </View>

        {/* Important Notes */}
        <View style={[styles.section, styles.warningSection]}>
          <Text style={styles.sectionTitle}>⚠️ Important Notes</Text>
          <Text style={styles.bulletPoint}>
            • Only works on Android (hardware back button)
          </Text>
          <Text style={styles.bulletPoint}>
            • Return true to block, false to allow
          </Text>
          <Text style={styles.bulletPoint}>
            • Clean up event listeners to prevent memory leaks
          </Text>
          <Text style={styles.bulletPoint}>
            • Don't overuse - users expect back button to work
          </Text>
          <Text style={styles.bulletPoint}>
            • Use BackHandler.exitApp() to programmatically exit
          </Text>
        </View>

        {/* Best Practices */}
        <View style={[styles.section, styles.infoSection]}>
          <Text style={styles.sectionTitle}>✅ Best Practices</Text>
          <Text style={styles.bulletPoint}>
            • Only disable when absolutely necessary
          </Text>
          <Text style={styles.bulletPoint}>
            • Provide alternative navigation options
          </Text>
          <Text style={styles.bulletPoint}>
            • Show clear indicators when back is disabled
          </Text>
          <Text style={styles.bulletPoint}>
            • Test thoroughly on Android devices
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
  warningTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#E65100',
    marginBottom: 8,
  },
  statusCard: {
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 12,
    borderWidth: 3,
  },
  disabled: {
    backgroundColor: '#FFEBEE',
    borderColor: '#F44336',
  },
  enabled: {
    backgroundColor: '#E8F5E9',
    borderColor: '#4CAF50',
  },
  statusEmoji: {
    fontSize: 48,
    marginBottom: 8,
  },
  statusText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  button: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonDisable: {
    backgroundColor: '#F44336',
  },
  buttonEnable: {
    backgroundColor: '#4CAF50',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  infoBox: {
    backgroundColor: '#E3F2FD',
    padding: 16,
    borderRadius: 8,
    marginTop: 12,
    alignItems: 'center',
  },
  infoText: {
    fontSize: 16,
    color: '#1976D2',
    marginBottom: 4,
  },
  infoSubtext: {
    fontSize: 12,
    color: '#1976D2',
    fontStyle: 'italic',
  },
  highlight: {
    fontWeight: 'bold',
    fontSize: 20,
    color: '#F44336',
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

export default CustomHookBackButton;
