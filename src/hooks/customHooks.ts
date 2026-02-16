import { useState, useEffect } from 'react';
// import NetInfo from '@react-native-community/netinfo';

/**
 * Custom Hook: useOnlineStatus
 * Tracks the device's network connectivity status
 * Note: Requires @react-native-community/netinfo to be installed
 */
export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(true);
  const [connectionType, setConnectionType] = useState<string>('unknown');

  useEffect(() => {
    // Note: Install @react-native-community/netinfo to use this
    // const unsubscribe = NetInfo.addEventListener((state) => {
    //   setIsOnline(state.isConnected ?? false);
    //   setConnectionType(state.type || 'unknown');
    // });
    // return () => unsubscribe();
    
    // Simulated for demo purposes
    console.log('Online status hook initialized');
  }, []);

  return { isOnline, connectionType };
}

/**
 * Custom Hook: useAppState
 * Tracks whether the app is in foreground, background, or inactive
 */
import { AppState, AppStateStatus } from 'react-native';

export function useAppState() {
  const [appState, setAppState] = useState<AppStateStatus>(AppState.currentState);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      setAppState(nextAppState);
    });

    return () => {
      subscription.remove();
    };
  }, []);

  return appState;
}

/**
 * Custom Hook: useDisableBackButton
 * Disables the Android hardware back button
 */
import { BackHandler } from 'react-native';

export function useDisableBackButton() {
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

/**
 * Custom Hook: useDebounce
 * Returns a debounced value after a specified delay
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

/**
 * Custom Hook: useToggle
 * Provides a boolean state with toggle functionality
 */
export function useToggle(initialValue = false): [boolean, () => void] {
  const [value, setValue] = useState(initialValue);

  const toggle = () => {
    setValue((prev) => !prev);
  };

  return [value, toggle];
}

/**
 * Custom Hook: usePrevious
 * Returns the previous value of a state/prop
 */
import { useRef } from 'react';

export function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T | undefined>(undefined);

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
}
