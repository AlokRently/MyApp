# Unified API Context vs Multiple Contexts

This project now demonstrates **both approaches** for managing multiple APIs.

## Approach 1: Multiple Separate Contexts

**File**: See `ProductContext.tsx`, `UsersContext.tsx`, `PostsContext.tsx`

```tsx
// In App.tsx
<ProductProvider>
  <UsersProvider>
    <PostsProvider>
      {/* App */}
    </PostsProvider>
  </UsersProvider>
</ProductProvider>

// In any component
import { useProducts } from '../context/ProductContext';
import { useUsers } from '../context/UsersContext';
import { usePosts } from '../context/PostsContext';

const MyComponent = () => {
  const { products } = useProducts();
  const { users } = useUsers();
  const { posts } = usePosts();
  // ...
};
```

**Pros:**
- Clear separation of concerns
- Each API is completely independent
- Easier to add/remove individual APIs
- Better code organization for large projects

**Cons:**
- More boilerplate code
- Multiple provider wrappers
- Need to import multiple hooks

---

## Approach 2: Single Unified Context

**File**: See `UnifiedAPIContext.tsx`

```tsx
// In App.tsx
<APIProvider>
  {/* App */}
</APIProvider>

// In any component
import { useAPI } from '../context/UnifiedAPIContext';

const MyComponent = () => {
  const { products, users, posts } = useAPI();
  // All APIs from one hook!
};
```

**Pros:**
- Single import, one hook
- Less boilerplate
- Simpler provider setup
- Easy to refresh all APIs at once

**Cons:**
- One large context file
- All APIs are coupled together
- Harder to maintain as more APIs are added

---

## Which to Use?

### Use **Unified Context** when:
- You have 2-5 APIs
- APIs are related to the same feature
- You often use multiple APIs together
- You want simpler code

### Use **Multiple Contexts** when:
- You have 5+ APIs
- APIs are for different features
- You want maximum flexibility
- You're building a large application

---

## Current Implementation

This demo app shows **BOTH** approaches:

1. **Multiple API Contexts** screen - Uses 3 separate contexts
2. **Unified API Context** screen - Uses 1 unified context

Both fetch the same data, just organized differently!

---

## Adding More APIs to Unified Context

Edit `UnifiedAPIContext.tsx`:

```tsx
// 1. Add interface
interface YourData {
  id: number;
  // fields...
}

// 2. Add to context type
interface APIContextType {
  // existing...
  yourData: YourData[];
  yourDataLoading: boolean;
  yourDataError: string | null;
  refreshYourData: () => void;
}

// 3. Add state
const [yourData, setYourData] = useState<YourData[]>([]);
const [yourDataLoading, setYourDataLoading] = useState(false);
const [yourDataError, setYourDataError] = useState<string | null>(null);

// 4. Add fetch function
const fetchYourData = () => {
  setYourDataLoading(true);
  fetch('YOUR_API_URL')
    .then(response => response.json())
    .then(data => {
      setYourData(data);
      setYourDataLoading(false);
    })
    .catch(err => {
      setYourDataError('Failed to fetch');
      setYourDataLoading(false);
    });
};

// 5. Call in useEffect
useEffect(() => {
  // existing fetches...
  fetchYourData();
}, []);

// 6. Add to provider value
<APIContext.Provider value={{ 
  // existing...
  yourData,
  yourDataLoading,
  yourDataError,
  refreshYourData: fetchYourData
}}>
```

That's it! Now use it anywhere:

```tsx
const { yourData, yourDataLoading } = useAPI();
```
