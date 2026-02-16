import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
  company: {
    name: string;
  };
}

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

interface APIContextType {
  // Products
  products: Product[];
  productsLoading: boolean;
  productsError: string | null;
  refreshProducts: () => void;
  
  // Users
  users: User[];
  usersLoading: boolean;
  usersError: string | null;
  refreshUsers: () => void;
  
  // Posts
  posts: Post[];
  postsLoading: boolean;
  postsError: string | null;
  refreshPosts: () => void;
  getPostsByUser: (userId: number) => Post[];
  
  // Global
  refreshAll: () => void;
}

const APIContext = createContext<APIContextType | undefined>(undefined);

export const APIProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Products State
  const [products, setProducts] = useState<Product[]>([]);
  const [productsLoading, setProductsLoading] = useState(false);
  const [productsError, setProductsError] = useState<string | null>(null);

  // Users State
  const [users, setUsers] = useState<User[]>([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [usersError, setUsersError] = useState<string | null>(null);

  // Posts State
  const [posts, setPosts] = useState<Post[]>([]);
  const [postsLoading, setPostsLoading] = useState(false);
  const [postsError, setPostsError] = useState<string | null>(null);

  // Fetch Products
  const fetchProducts = () => {
    setProductsLoading(true);
    setProductsError(null);
    
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => {
        setProducts(data);
        setProductsLoading(false);
        console.log('Products fetched:', data.length);
      })
      .catch(err => {
        setProductsError('Failed to fetch products');
        setProductsLoading(false);
        console.error('Error fetching products:', err);
      });
  };

  // Fetch Users
  const fetchUsers = () => {
    setUsersLoading(true);
    setUsersError(null);
    
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => {
        setUsers(data);
        setUsersLoading(false);
        console.log('Users fetched:', data.length);
      })
      .catch(err => {
        setUsersError('Failed to fetch users');
        setUsersLoading(false);
        console.error('Error fetching users:', err);
      });
  };

  // Fetch Posts
  const fetchPosts = () => {
    setPostsLoading(true);
    setPostsError(null);
    
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(data => {
        setPosts(data);
        setPostsLoading(false);
        console.log('Posts fetched:', data.length);
      })
      .catch(err => {
        setPostsError('Failed to fetch posts');
        setPostsLoading(false);
        console.error('Error fetching posts:', err);
      });
  };

  // Fetch all APIs on mount
  useEffect(() => {
    fetchProducts();
    fetchUsers();
    fetchPosts();
  }, []);

  // Refresh functions
  const refreshProducts = () => fetchProducts();
  const refreshUsers = () => fetchUsers();
  const refreshPosts = () => fetchPosts();
  
  const refreshAll = () => {
    fetchProducts();
    fetchUsers();
    fetchPosts();
  };

  // Helper function
  const getPostsByUser = (userId: number) => {
    return posts.filter(post => post.userId === userId);
  };

  return (
    <APIContext.Provider 
      value={{ 
        products, 
        productsLoading, 
        productsError, 
        refreshProducts,
        users, 
        usersLoading, 
        usersError, 
        refreshUsers,
        posts, 
        postsLoading, 
        postsError, 
        refreshPosts,
        getPostsByUser,
        refreshAll 
      }}
    >
      {children}
    </APIContext.Provider>
  );
};

export const useAPI = () => {
  const context = useContext(APIContext);
  if (context === undefined) {
    throw new Error('useAPI must be used within an APIProvider');
  }
  return context;
};
