import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

interface PostsContextType {
  posts: Post[];
  loading: boolean;
  error: string | null;
  refreshPosts: () => void;
  getPostsByUser: (userId: number) => Post[];
}

const PostsContext = createContext<PostsContextType | undefined>(undefined);

export const PostsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPosts = () => {
    setLoading(true);
    setError(null);
    
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
        console.log('Posts fetched:', data.length, 'posts');
      })
      .catch(err => {
        setError('Failed to fetch posts');
        setLoading(false);
        console.error('Error fetching posts:', err);
      });
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const refreshPosts = () => {
    fetchPosts();
  };

  const getPostsByUser = (userId: number) => {
    return posts.filter(post => post.userId === userId);
  };

  return (
    <PostsContext.Provider value={{ posts, loading, error, refreshPosts, getPostsByUser }}>
      {children}
    </PostsContext.Provider>
  );
};

export const usePosts = () => {
  const context = useContext(PostsContext);
  if (context === undefined) {
    throw new Error('usePosts must be used within a PostsProvider');
  }
  return context;
};
