# Multiple API Contexts - Pattern Guide

This project demonstrates how to use multiple API contexts to fetch and share data across screens.

## Current API Contexts

### 1. ProductContext
- **API**: `https://fakestoreapi.com/products`
- **Hook**: `useProducts()`
- **Data**: Products with images, prices, ratings

### 2. UsersContext
- **API**: `https://jsonplaceholder.typicode.com/users`
- **Hook**: `useUsers()`
- **Data**: User profiles with contact info

### 3. PostsContext
- **API**: `https://jsonplaceholder.typicode.com/posts`
- **Hook**: `usePosts()`
- **Data**: Blog posts with titles and content

## How to Add a New API Context

### Step 1: Create Context File
Create a new file in `src/context/YourContext.tsx`:

```tsx
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface YourDataType {
  id: number;
  // Add your data fields here
}

interface YourContextType {
  data: YourDataType[];
  loading: boolean;
  error: string | null;
  refreshData: () => void;
}

const YourContext = createContext<YourContextType | undefined>(undefined);

export const YourProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [data, setData] = useState<YourDataType[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = () => {
    setLoading(true);
    setError(null);
    
    fetch('YOUR_API_URL_HERE')
      .then(response => response.json())
      .then(result => {
        setData(result);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to fetch data');
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const refreshData = () => {
    fetchData();
  };

  return (
    <YourContext.Provider value={{ data, loading, error, refreshData }}>
      {children}
    </YourContext.Provider>
  );
};

export const useYourData = () => {
  const context = useContext(YourContext);
  if (context === undefined) {
    throw new Error('useYourData must be used within a YourProvider');
  }
  return context;
};
```

### Step 2: Add Provider to App.tsx
Wrap your app with the new provider:

```tsx
import { YourProvider } from './src/context/YourContext';

// In App component:
return (
  <ProductProvider>
    <UsersProvider>
      <PostsProvider>
        <YourProvider>
          <NavigationContainer>
            {/* Your navigation */}
          </NavigationContainer>
        </YourProvider>
      </PostsProvider>
    </UsersProvider>
  </ProductProvider>
);
```

### Step 3: Use in Any Component
Use the hook in any screen or component:

```tsx
import { useYourData } from '../context/YourContext';

const YourScreen = () => {
  const { data, loading, error, refreshData } = useYourData();

  if (loading) return <ActivityIndicator />;
  if (error) return <Text>{error}</Text>;

  return (
    <View>
      {data.map(item => (
        <Text key={item.id}>{item.name}</Text>
      ))}
    </View>
  );
};
```

## Benefits of Multiple Contexts

1. **Separation of Concerns**: Each API has its own context and state
2. **Independent Loading States**: Each API can load/error independently
3. **Reusability**: Use any context in any component
4. **No Prop Drilling**: Data available anywhere without passing props
5. **Type Safety**: Full TypeScript support for each API's data structure

## Example APIs You Can Add

- Weather API: `https://api.openweathermap.org`
- News API: `https://newsapi.org`
- GitHub API: `https://api.github.com`
- Any REST API of your choice

## Tips

- Keep contexts focused on a single data source
- Add helper methods to contexts for filtering/searching data
- Use proper TypeScript types for API responses
- Handle loading and error states consistently
- Consider adding pagination for large datasets
