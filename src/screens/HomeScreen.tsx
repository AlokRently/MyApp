import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const demoItems = [
    {
      id: '1',
      title: 'useState Demo',
      description: 'Managing local component state',
      screen: 'UseStateDemo' as const,
      color: '#4A90E2',
    },
    {
      id: '2',
      title: 'useEffect Demo',
      description: 'Side effects & lifecycle management',
      screen: 'UseEffectDemo' as const,
      color: '#50C878',
    },
    {
      id: '3',
      title: 'useCallback Demo',
      description: 'Memoizing functions',
      screen: 'UseCallbackDemo' as const,
      color: '#F39C12',
    },
    {
      id: '4',
      title: 'useMemo Demo',
      description: 'Memoizing expensive computations',
      screen: 'UseMemoDemo' as const,
      color: '#9B59B6',
    },
    {
      id: '5',
      title: 'useRef Demo',
      description: 'Persistent references without re-renders',
      screen: 'UseRefDemo' as const,
      color: '#E74C3C',
    },
    {
      id: '6',
      title: 'useLayoutEffect Demo',
      description: 'Synchronous layout measurements',
      screen: 'UseLayoutEffectDemo' as const,
      color: '#1ABC9C',
    },
    {
      id: '7',
      title: 'Custom Hook: Online Status',
      description: 'Reusable online/offline detection',
      screen: 'CustomHookOnlineStatus' as const,
      color: '#3498DB',
    },
    {
      id: '8',
      title: 'Custom Hook: App State',
      description: 'Track app foreground/background',
      screen: 'CustomHookAppState' as const,
      color: '#E67E22',
    },
    {
      id: '9',
      title: 'Custom Hook: Back Button',
      description: 'Disable Android back button',
      screen: 'CustomHookBackButton' as const,
      color: '#95A5A6',
    },
    // {
    //   id: '10',
    //   title: 'Context API Demo',
    //   description: 'Global state management',
    //   screen: 'ContextDemo' as const,
    //   color: '#2ECC71',
    // },
    // {
    //   id: '11',
    //   title: 'Product List (API + Context)',
    //   description: 'Fetch API data and share via Context',
    //   screen: 'ProductList' as const,
    //   color: '#E91E63',
    // },
    // {
    //   id: '12',
    //   title: 'Multiple API Contexts',
    //   description: 'Three APIs with separate contexts',
    //   screen: 'MultiAPIDemo' as const,
    //   color: '#9C27B0',
    // },
    // {
    //   id: '13',
    //   title: 'Unified API Context',
    //   description: 'All APIs in one single context',
    //   screen: 'UnifiedAPIDemo' as const,
    //   color: '#FF5722',
    // },
    {
      id: '10',
      title: 'Conditional Hook Error',
      description: 'What happens when you break the rules',
      screen: 'ConditionalHookDemo' as const,
      color: '#F44336',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>React Hooks Demo</Text>
        <Text style={styles.headerSubtitle}>
          Tap any item to see the implementation
        </Text>
      </View>
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {demoItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.card, { borderLeftColor: item.color }]}
            onPress={() => navigation.navigate(item.screen)}
            activeOpacity={0.7}
          >
            <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
              <Text style={styles.iconText}>{item.id}</Text>
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDescription}>{item.description}</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    paddingTop: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E1E8ED',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderLeftWidth: 4,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 13,
    color: '#7F8C8D',
  },
  arrow: {
    fontSize: 24,
    color: '#BDC3C7',
    marginLeft: 8,
  },
});

export default HomeScreen;
