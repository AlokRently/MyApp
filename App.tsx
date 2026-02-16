/**
 * React Hooks Demo App
 * Comprehensive demonstration of React Hooks best practices
 * 
 * @format
 */

import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// Import navigation types
import { RootStackParamList } from './src/navigation/types';

// Import screens
import HomeScreen from './src/screens/HomeScreen';
import UseStateDemo from './src/screens/UseStateDemo';
import UseEffectDemo from './src/screens/UseEffectDemo';
import UseCallbackDemo from './src/screens/UseCallbackDemo';
import UseMemoDemo from './src/screens/UseMemoDemo';
import UseRefDemo from './src/screens/UseRefDemo';
import UseLayoutEffectDemo from './src/screens/UseLayoutEffectDemo';
import CustomHookOnlineStatus from './src/screens/CustomHookOnlineStatus';
import CustomHookAppState from './src/screens/CustomHookAppState';
import CustomHookBackButton from './src/screens/CustomHookBackButton';
import ContextDemo from './src/screens/ContextDemo';
import ProductListScreen from './src/screens/ProductListScreen';
import ProductDetailScreen from './src/screens/ProductDetailScreen';
import MultiAPIDemo from './src/screens/MultiAPIDemo';
import UnifiedAPIDemo from './src/screens/UnifiedAPIDemo';
import ConditionalHookDemo from './src/screens/ConditionalHookDemo';

// Import Context Providers
import { ProductProvider } from './src/context/ProductContext';
import { UsersProvider } from './src/context/UsersContext';
import { PostsProvider } from './src/context/PostsContext';
import { APIProvider } from './src/context/UnifiedAPIContext';

const Stack = createNativeStackNavigator<RootStackParamList>();

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <APIProvider>
          <ProductProvider>
            <UsersProvider>
              <PostsProvider>
                <NavigationContainer>
                  <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
            <Stack.Navigator
            initialRouteName="Home"
            screenOptions={{
              headerStyle: {
                backgroundColor: '#4A90E2',
              },
              headerTintColor: '#FFFFFF',
              headerTitleStyle: {
                fontWeight: 'bold',
              },
            }}
          >
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{ title: 'React Hooks Demo' }}
            />
            <Stack.Screen
              name="UseStateDemo"
              component={UseStateDemo}
              options={{ title: 'useState' }}
            />
            <Stack.Screen
              name="UseEffectDemo"
              component={UseEffectDemo}
              options={{ title: 'useEffect' }}
            />
            <Stack.Screen
              name="UseCallbackDemo"
              component={UseCallbackDemo}
              options={{ title: 'useCallback' }}
            />
            <Stack.Screen
              name="UseMemoDemo"
              component={UseMemoDemo}
              options={{ title: 'useMemo' }}
            />
            <Stack.Screen
              name="UseRefDemo"
              component={UseRefDemo}
              options={{ title: 'useRef' }}
            />
            <Stack.Screen
              name="UseLayoutEffectDemo"
              component={UseLayoutEffectDemo}
              options={{ title: 'useLayoutEffect' }}
            />
            <Stack.Screen
              name="CustomHookOnlineStatus"
              component={CustomHookOnlineStatus}
              options={{ title: 'Custom Hook: Online Status' }}
            />
            <Stack.Screen
              name="CustomHookAppState"
              component={CustomHookAppState}
              options={{ title: 'Custom Hook: App State' }}
            />
            <Stack.Screen
              name="CustomHookBackButton"
              component={CustomHookBackButton}
              options={{ title: 'Custom Hook: Back Button' }}
            />
            <Stack.Screen
              name="ContextDemo"
              component={ContextDemo}
              options={{ title: 'Context API' }}
            />
            <Stack.Screen
              name="ProductList"
              component={ProductListScreen}
              options={{ title: 'Products' }}
            />
            <Stack.Screen
              name="ProductDetail"
              component={ProductDetailScreen}
              options={{ title: 'Product Details' }}
            />
            <Stack.Screen
              name="MultiAPIDemo"
              component={MultiAPIDemo}
              options={{ title: 'Multiple APIs' }}
            />
            <Stack.Screen
              name="UnifiedAPIDemo"
              component={UnifiedAPIDemo}
              options={{ title: 'Unified API Context' }}
            />
            <Stack.Screen
              name="ConditionalHookDemo"
              component={ConditionalHookDemo}
              options={{ title: 'Conditional Hooks Error' }}
            />
          </Stack.Navigator>
                </NavigationContainer>
              </PostsProvider>
            </UsersProvider>
          </ProductProvider>
        </APIProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default App;
