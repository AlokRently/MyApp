import React, { createContext, useContext, useState, ReactNode } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Switch,
} from 'react-native';

// Define theme interface
interface Theme {
  background: string;
  text: string;
  card: string;
  primary: string;
}

// Define context type
interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
}

// Create Context
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Theme configurations
const lightTheme: Theme = {
  background: '#F5F7FA',
  text: '#2C3E50',
  card: '#FFFFFF',
  primary: '#4A90E2',
};

const darkTheme: Theme = {
  background: '#2C3E50',
  text: '#ECF0F1',
  card: '#34495E',
  primary: '#5DADE2',
};

// Theme Provider Component
export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const theme = isDark ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook to use theme context
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Child Component that consumes context
const ThemedCard: React.FC<{ title: string; content: string}> = ({ title, content }) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.card }]}>
      <Text style={[styles.cardTitle, { color: theme.text }]}>{title}</Text>
      <Text style={[styles.cardContent, { color: theme.text }]}>{content}</Text>
    </View>
  );
};

// Main Demo Component
const ContextDemoContent: React.FC = () => {
  const { theme, isDark, toggleTheme } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: theme.text }]}>Context API Demo</Text>
        <Text style={[styles.subtitle, { color: theme.text }]}>
          Global State Management
        </Text>

        {/* Theme Toggle */}
        <View style={[styles.section, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Theme Control
          </Text>
          <View style={styles.themeToggle}>
            <Text style={[styles.themeLabel, { color: theme.text }]}>
              {isDark ? '🌙 Dark Mode' : '☀️ Light Mode'}
            </Text>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: '#767577', true: '#5DADE2' }}
              thumbColor={isDark ? '#ECF0F1' : '#f4f3f4'}
            />
          </View>
        </View>

        {/* Explanation */}
        <View style={[styles.section, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            🎯 Purpose
          </Text>
          <Text style={[styles.description, { color: theme.text }]}>
            Context API provides a way to share data across the component tree
            without passing props manually at every level (prop drilling).
          </Text>
        </View>

        {/* Themed Cards - demonstrate context consumption */}
        <ThemedCard
          title="Card 1"
          content="This card uses theme from context"
        />
        <ThemedCard
          title="Card 2"
          content="No prop drilling needed!"
        />
        <ThemedCard
          title="Card 3"
          content="All cards update automatically"
        />

        {/* Context Implementation */}
        <View style={[styles.section, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            1. Create Context
          </Text>
          
          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              {`// Create context\n`}
              const ThemeContext = createContext&lt;ThemeContextType&gt;();
{'\n\n'}
              {`// Provider Component\n`}
              export const ThemeProvider = ({'{'} children {'}'}) =&gt; {'{'}
{'\n'}  const [isDark, setIsDark] = useState(false);
{'\n'}  const theme = isDark ? darkTheme : lightTheme;
{'\n\n'}
              {'  '}return (
{'\n'}    &lt;ThemeContext.Provider value={'{{'} theme, isDark, toggleTheme {'}}'}{'&gt;'}
{'\n'}      {'{'}children{'}'}
{'\n'}    &lt;/ThemeContext.Provider&gt;
{'\n'}  );
{'\n'}
              {'}'};
            </Text>
          </View>
        </View>

        {/* Usage */}
        <View style={[styles.section, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            2. Wrap App with Provider
          </Text>
          
          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              {`// App.tsx\n`}
              function App() {'{'}
{'\n'}  return (
{'\n'}    &lt;ThemeProvider&gt;
{'\n'}      &lt;MyApp /&gt;
{'\n'}    &lt;/ThemeProvider&gt;
{'\n'}  );
{'\n'}
              {'}'}
            </Text>
          </View>
        </View>

        {/* Consume Context */}
        <View style={[styles.section, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            3. Consume Context
          </Text>
          
          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              {`// Custom Hook\n`}
              const useTheme = () =&gt; {'{'}
{'\n'}  const context = useContext(ThemeContext);
{'\n'}  if (!context) throw new Error('Missing Provider');
{'\n'}  return context;
{'\n'}
              {'}'};
{'\n\n'}
              {`// In Component\n`}
              function MyComponent() {'{'}
{'\n'}  const {'{'} theme, isDark, toggleTheme {'}'} = useTheme();
{'\n'}  
{'\n'}  return &lt;View style={'{{'} backgroundColor: theme.background {'}}'}{'&gt;'}...&lt;/View&gt;;
{'\n'}
              {'}'}
            </Text>
          </View>
        </View>

        {/* Advantages */}
        <View style={[styles.section, styles.successSection]}>
          <Text style={styles.sectionTitle}>✅ Advantages</Text>
          <Text style={styles.bulletPoint}>• Avoid prop drilling</Text>
          <Text style={styles.bulletPoint}>• Share state globally</Text>
          <Text style={styles.bulletPoint}>• Cleaner component trees</Text>
          <Text style={styles.bulletPoint}>• Easy to maintain</Text>
          <Text style={styles.bulletPoint}>• Type-safe with TypeScript</Text>
        </View>

        {/* When to Use */}
        <View style={[styles.section, styles.infoSection]}>
          <Text style={styles.sectionTitle}>💡 When to Use Context</Text>
          <Text style={styles.bulletPoint}>
            ✅ Theme (dark/light mode)
          </Text>
          <Text style={styles.bulletPoint}>
            ✅ User authentication state
          </Text>
          <Text style={styles.bulletPoint}>
            ✅ Language/locale settings
          </Text>
          <Text style={styles.bulletPoint}>
            ✅ App configuration
          </Text>
          <Text style={styles.bulletPoint}>
            ❌ Frequent updates (use Redux/Zustand)
          </Text>
          <Text style={styles.bulletPoint}>
            ❌ Complex state logic (use Redux)
          </Text>
        </View>

        {/* Best Practices */}
        <View style={[styles.section, styles.warningSection]}>
          <Text style={styles.sectionTitle}>✅ Best Practices</Text>
          <Text style={styles.bulletPoint}>
            • Create custom hooks for each context
          </Text>
          <Text style={styles.bulletPoint}>
            • Split contexts by concern (auth, theme, etc.)
          </Text>
          <Text style={styles.bulletPoint}>
            • Add error checking in custom hooks
          </Text>
          <Text style={styles.bulletPoint}>
            • Use TypeScript for type safety
          </Text>
          <Text style={styles.bulletPoint}>
            • Avoid overusing - can cause unnecessary re-renders
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Wrapper with provider
const ContextDemo: React.FC = () => {
  return (
    <ThemeProvider>
      <ContextDemoContent />
    </ThemeProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
  },
  section: {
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
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    marginBottom: 12,
  },
  themeToggle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  themeLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  cardContent: {
    fontSize: 14,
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

export default ContextDemo;
