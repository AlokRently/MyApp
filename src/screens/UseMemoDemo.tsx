import React, { useState, useMemo, memo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  TextInput,
} from 'react-native';

// Expensive computation function
const expensiveCalculation = (num: number): number => {
  console.log('Running expensive calculation...');
  let result = 0;
  for (let i = 0; i < 100000000; i++) {
    result += num;
  }
  return result;
};

// Filter and sort function
const filterAndSortItems = (items: string[], searchTerm: string) => {
  console.log('Filtering and sorting items...');
  return items
    .filter((item) => item.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => a.localeCompare(b));
};

const UseMemoDemo: React.FC = () => {
  const [count, setCount] = useState(0);
  const [number, setNumber] = useState(5);
  const [searchTerm, setSearchTerm] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  // Sample data
  const items = [
    'Apple', 'Banana', 'Cherry', 'Date', 'Elderberry',
    'Fig', 'Grape', 'Honeydew', 'Indian Fig', 'Jackfruit',
    'Kiwi', 'Lemon', 'Mango', 'Nectarine', 'Orange',
  ];

  // ❌ Without useMemo: Runs on every render
  const expensiveResultWithout = expensiveCalculation(number);

  // ✅ With useMemo: Only recalculates when number changes
  const expensiveResultWith = useMemo(() => {
    return expensiveCalculation(number);
  }, [number]);

  // ✅ useMemo for filtering/sorting
  const filteredItems = useMemo(() => {
    return filterAndSortItems(items, searchTerm);
  }, [searchTerm]); // Only recompute when searchTerm changes

  // ✅ useMemo for derived state
  const stats = useMemo(() => {
    return {
      total: items.length,
      filtered: filteredItems.length,
      percentage: ((filteredItems.length / items.length) * 100).toFixed(1),
    };
  }, [filteredItems, items.length]);

  // ✅ useMemo for object/array references
  const theme = useMemo(() => ({
    backgroundColor: darkMode ? '#2C3E50' : '#FFFFFF',
    textColor: darkMode ? '#ECF0F1' : '#2C3E50',
  }), [darkMode]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.backgroundColor }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: theme.textColor }]}>useMemo Demo</Text>
        <Text style={[styles.subtitle, { color: theme.textColor }]}>
          Memoizing Expensive Computations
        </Text>

        {/* Explanation */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎯 Purpose</Text>
          <Text style={styles.description}>
            useMemo caches the result of expensive calculations and only recalculates
            when dependencies change. This optimizes performance.
          </Text>
        </View>

        {/* Expensive Calculation Demo */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>1. Expensive Calculation</Text>
          <Text style={styles.description}>
            The memoized calculation only runs when "number" changes, not when "count" changes
          </Text>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Number for calculation:</Text>
            <View style={styles.numberControl}>
              <TouchableOpacity
                style={styles.smallButton}
                onPress={() => setNumber((prev) => Math.max(1, prev - 1))}
              >
                <Text style={styles.smallButtonText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.numberText}>{number}</Text>
              <TouchableOpacity
                style={styles.smallButton}
                onPress={() => setNumber((prev) => prev + 1)}
              >
                <Text style={styles.smallButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.resultBox}>
            <Text style={styles.resultLabel}>Memoized Result:</Text>
            <Text style={styles.resultValue}>{expensiveResultWith}</Text>
          </View>

          <Text style={styles.hint}>
            💡 Change count below - calculation won't re-run!
          </Text>

          <TouchableOpacity
            style={[styles.button, styles.buttonPrimary]}
            onPress={() => setCount((prev) => prev + 1)}
          >
            <Text style={styles.buttonText}>Unrelated State: {count}</Text>
          </TouchableOpacity>

          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              // ✅ With useMemo{'\n'}
              const result = useMemo(() =&gt; {'{'}
{'\n'}  return expensiveCalculation(number);
{'\n'}{'}'}, [number]);  // Only recalc when number changes
            </Text>
          </View>
        </View>

        {/* Filtering/Sorting Demo */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>2. Filtering & Sorting</Text>
          <Text style={styles.description}>
            Common use case: memoize filtered/sorted lists
          </Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Search fruits..."
            value={searchTerm}
            onChangeText={setSearchTerm}
            placeholderTextColor="#999"
          />

          <View style={styles.statsContainer}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{stats.total}</Text>
              <Text style={styles.statLabel}>Total</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{stats.filtered}</Text>
              <Text style={styles.statLabel}>Filtered</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{stats.percentage}%</Text>
              <Text style={styles.statLabel}>Match</Text>
            </View>
          </View>

          <View style={styles.itemsList}>
            {filteredItems.map((item, index) => (
              <View key={index} style={styles.item}>
                <Text style={styles.itemText}>{item}</Text>
              </View>
            ))}
          </View>

          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              const filtered = useMemo(() =&gt; {'{'}
{'\n'}  return items
{'\n'}    .filter(item =&gt; item.includes(search))
{'\n'}    .sort((a, b) =&gt; a.localeCompare(b));
{'\n'}{'}'}, [items, search]);
            </Text>
          </View>
        </View>

        {/* Object/Array References */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>3. Object/Array References</Text>
          <Text style={styles.description}>
            Prevent new references on every render
          </Text>

          <TouchableOpacity
            style={[styles.button, styles.buttonTheme]}
            onPress={() => setDarkMode((prev) => !prev)}
          >
            <Text style={styles.buttonText}>
              {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </Text>
          </TouchableOpacity>

          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              const theme = useMemo(() =&gt; ({'{'} 
{'\n'}  backgroundColor: dark ? '#000' : '#fff',
{'\n'}  textColor: dark ? '#fff' : '#000',
{'\n'}{'}'} ), [dark]);
{'\n\n'}
              {'// Without useMemo, new object every render'}
{'\n'}{'// With useMemo, same reference until dark changes'}
            </Text>
          </View>
        </View>

        {/* When to Use */}
        <View style={[styles.section, styles.infoSection]}>
          <Text style={styles.sectionTitle}>💡 When to Use useMemo</Text>
          <Text style={styles.bulletPoint}>
            ✅ Expensive calculations (loops, complex operations)
          </Text>
          <Text style={styles.bulletPoint}>
            ✅ Filtering or sorting large lists
          </Text>
          <Text style={styles.bulletPoint}>
            ✅ Objects/arrays passed to child components with memo()
          </Text>
          <Text style={styles.bulletPoint}>
            ✅ Derived state that's expensive to compute
          </Text>
          <Text style={styles.bulletPoint}>
            ❌ Simple calculations (addition, string concat)
          </Text>
          <Text style={styles.bulletPoint}>
            ❌ Don't overuse - measure performance first
          </Text>
        </View>

        {/* useMemo vs useCallback */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔄 useMemo vs useCallback</Text>
          
          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              // useMemo: Memoizes the RESULT{'\n'}
              const value = useMemo(() =&gt; compute(), [dep]);
{'\n\n'}
              // useCallback: Memoizes the FUNCTION{'\n'}
              const fn = useCallback(() =&gt; compute(), [dep]);
{'\n\n'}
              // These are equivalent:{'\n'}
              useCallback(fn, deps) === useMemo(() =&gt; fn, deps)
            </Text>
          </View>
        </View>

        {/* Best Practices */}
        <View style={[styles.section, styles.successSection]}>
          <Text style={styles.sectionTitle}>✅ Best Practices</Text>
          <Text style={styles.bulletPoint}>• Profile before memoizing</Text>
          <Text style={styles.bulletPoint}>• Include all dependencies</Text>
          <Text style={styles.bulletPoint}>• Use for computationally expensive operations</Text>
          <Text style={styles.bulletPoint}>• Combine with memo() for child components</Text>
          <Text style={styles.bulletPoint}>• Don't memoize everything</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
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
  inputContainer: {
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 14,
    color: '#7F8C8D',
    marginBottom: 8,
  },
  numberControl: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallButton: {
    backgroundColor: '#9B59B6',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  smallButtonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  numberText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#9B59B6',
    marginHorizontal: 24,
  },
  resultBox: {
    backgroundColor: '#F5F7FA',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 12,
    borderWidth: 2,
    borderColor: '#9B59B6',
  },
  resultLabel: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  resultValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#9B59B6',
    marginTop: 4,
  },
  hint: {
    fontSize: 12,
    color: '#7F8C8D',
    fontStyle: 'italic',
    marginBottom: 8,
    textAlign: 'center',
  },
  button: {
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 8,
  },
  buttonPrimary: {
    backgroundColor: '#9B59B6',
  },
  buttonTheme: {
    backgroundColor: '#34495E',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  searchInput: {
    backgroundColor: '#F5F7FA',
    borderWidth: 1,
    borderColor: '#E1E8ED',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 12,
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#9B59B6',
  },
  statLabel: {
    fontSize: 12,
    color: '#7F8C8D',
    marginTop: 2,
  },
  itemsList: {
    maxHeight: 200,
  },
  item: {
    backgroundColor: '#F5F7FA',
    padding: 10,
    borderRadius: 6,
    marginBottom: 6,
  },
  itemText: {
    fontSize: 14,
    color: '#2C3E50',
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

export default UseMemoDemo;
