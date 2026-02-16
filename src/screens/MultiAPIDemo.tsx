import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { useProducts } from '../context/ProductContext';
import { useUsers } from '../context/UsersContext';
import { usePosts } from '../context/PostsContext';

const MultiAPIDemo: React.FC = () => {
  const { products, loading: productsLoading } = useProducts();
  const { users, loading: usersLoading } = useUsers();
  const { posts, loading: postsLoading } = usePosts();
  const [activeTab, setActiveTab] = useState<'products' | 'users' | 'posts'>('products');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Multiple API Contexts</Text>
        <Text style={styles.subtitle}>Three different APIs using Context</Text>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'products' && styles.activeTab]}
          onPress={() => setActiveTab('products')}
        >
          <Text style={[styles.tabText, activeTab === 'products' && styles.activeTabText]}>
            Products
          </Text>
          {!productsLoading && (
            <Text style={[styles.badge, activeTab === 'products' && styles.activeBadge]}>
              {products.length}
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'users' && styles.activeTab]}
          onPress={() => setActiveTab('users')}
        >
          <Text style={[styles.tabText, activeTab === 'users' && styles.activeTabText]}>
            Users
          </Text>
          {!usersLoading && (
            <Text style={[styles.badge, activeTab === 'users' && styles.activeBadge]}>
              {users.length}
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'posts' && styles.activeTab]}
          onPress={() => setActiveTab('posts')}
        >
          <Text style={[styles.tabText, activeTab === 'posts' && styles.activeTabText]}>
            Posts
          </Text>
          {!postsLoading && (
            <Text style={[styles.badge, activeTab === 'posts' && styles.activeBadge]}>
              {posts.length}
            </Text>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {activeTab === 'products' && (
          <View style={styles.section}>
            <View style={styles.apiInfo}>
              <Text style={styles.apiLabel}>API:</Text>
              <Text style={styles.apiUrl}>fakestoreapi.com/products</Text>
            </View>
            {productsLoading ? (
              <ActivityIndicator size="large" color="#4A90E2" />
            ) : (
              products.slice(0, 5).map((product) => (
                <View key={product.id} style={styles.card}>
                  <Text style={styles.cardTitle}>{product.title}</Text>
                  <Text style={styles.cardSubtitle}>{product.category}</Text>
                  <Text style={styles.cardPrice}>${product.price}</Text>
                </View>
              ))
            )}
          </View>
        )}

        {activeTab === 'users' && (
          <View style={styles.section}>
            <View style={styles.apiInfo}>
              <Text style={styles.apiLabel}>API:</Text>
              <Text style={styles.apiUrl}>jsonplaceholder.typicode.com/users</Text>
            </View>
            {usersLoading ? (
              <ActivityIndicator size="large" color="#4A90E2" />
            ) : (
              users.map((user) => (
                <View key={user.id} style={styles.card}>
                  <Text style={styles.cardTitle}>{user.name}</Text>
                  <Text style={styles.cardSubtitle}>@{user.username}</Text>
                  <Text style={styles.cardDetail}>{user.email}</Text>
                  <Text style={styles.cardDetail}>{user.company.name}</Text>
                </View>
              ))
            )}
          </View>
        )}

        {activeTab === 'posts' && (
          <View style={styles.section}>
            <View style={styles.apiInfo}>
              <Text style={styles.apiLabel}>API:</Text>
              <Text style={styles.apiUrl}>jsonplaceholder.typicode.com/posts</Text>
            </View>
            {postsLoading ? (
              <ActivityIndicator size="large" color="#4A90E2" />
            ) : (
              posts.slice(0, 10).map((post) => (
                <View key={post.id} style={styles.card}>
                  <Text style={styles.cardTitle}>{post.title}</Text>
                  <Text style={styles.cardBody} numberOfLines={2}>
                    {post.body}
                  </Text>
                  <Text style={styles.cardMeta}>User ID: {post.userId}</Text>
                </View>
              ))
            )}
          </View>
        )}
      </ScrollView>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Multiple Context Providers</Text>
        <Text style={styles.infoText}>
          All three APIs are fetched independently using separate Context providers:
          ProductProvider, UsersProvider, and PostsProvider
        </Text>
      </View>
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
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E1E8ED',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  subtitle: {
    fontSize: 14,
    color: '#7F8C8D',
    marginTop: 4,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E1E8ED',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#4A90E2',
  },
  tabText: {
    fontSize: 14,
    color: '#7F8C8D',
    fontWeight: '600',
  },
  activeTabText: {
    color: '#4A90E2',
  },
  badge: {
    fontSize: 10,
    color: '#7F8C8D',
    marginTop: 2,
  },
  activeBadge: {
    color: '#4A90E2',
  },
  content: {
    flex: 1,
  },
  section: {
    padding: 16,
  },
  apiInfo: {
    backgroundColor: '#E3F2FD',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  apiLabel: {
    fontSize: 12,
    color: '#1976D2',
    fontWeight: '600',
  },
  apiUrl: {
    fontSize: 12,
    color: '#1565C0',
    fontFamily: 'Courier',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#FFFFFF',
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
    color: '#2C3E50',
    marginBottom: 6,
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#7F8C8D',
    marginBottom: 4,
  },
  cardDetail: {
    fontSize: 12,
    color: '#95A5A6',
    marginTop: 2,
  },
  cardPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#27AE60',
    marginTop: 8,
  },
  cardBody: {
    fontSize: 14,
    color: '#34495E',
    lineHeight: 20,
    marginBottom: 8,
  },
  cardMeta: {
    fontSize: 11,
    color: '#95A5A6',
  },
  infoBox: {
    backgroundColor: '#E8F5E9',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#C8E6C9',
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2E7D32',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 12,
    color: '#388E3C',
    lineHeight: 18,
  },
});

export default MultiAPIDemo;
