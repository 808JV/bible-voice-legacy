import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { useAuth } from '../hooks/useAuth';
import { logout } from '../services/auth';

export default function HomeScreen() {
  const { user } = useAuth();

  const quickActions = [
    { id: '1', title: 'Start Recording', icon: '🎙', description: 'Record a new Bible passage' },
    { id: '2', title: 'Browse Bible', icon: '📖', description: 'Select a passage to read' },
    { id: '3', title: 'My Audiobooks', icon: '📚', description: 'View your recordings' },
    { id: '4', title: 'Share', icon: '👨‍👩‍👧‍👦', description: 'Share with family' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>
            Welcome back,
          </Text>
          <Text style={styles.name}>{user?.displayName || 'Reader'}</Text>
        </View>
        <TouchableOpacity onPress={logout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.statsCard}>
        <Text style={styles.statsTitle}>Your Legacy</Text>
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Recordings</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Audiobooks</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Shared</Text>
          </View>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <FlatList
        data={quickActions}
        numColumns={2}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={styles.actionRow}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.actionCard}>
            <Text style={styles.actionIcon}>{item.icon}</Text>
            <Text style={styles.actionTitle}>{item.title}</Text>
            <Text style={styles.actionDesc}>{item.description}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 16,
    color: '#aaa',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e0c068',
  },
  logoutButton: {
    padding: 8,
  },
  logoutText: {
    color: '#aaa',
    fontSize: 14,
  },
  statsCard: {
    backgroundColor: '#2a2a4a',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#e0c068',
  },
  statLabel: {
    fontSize: 12,
    color: '#aaa',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  actionRow: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  actionCard: {
    backgroundColor: '#2a2a4a',
    borderRadius: 12,
    padding: 16,
    width: '48%',
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  actionDesc: {
    fontSize: 11,
    color: '#aaa',
    textAlign: 'center',
  },
});
