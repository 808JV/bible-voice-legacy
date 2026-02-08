import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function MyBooksScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Audiobooks</Text>

      <View style={styles.emptyState}>
        <Text style={styles.emptyIcon}>📚</Text>
        <Text style={styles.emptyTitle}>No audiobooks yet</Text>
        <Text style={styles.emptyDescription}>
          Start recording Bible passages to create your first audiobook. Your
          recordings will be compiled into shareable audiobooks for your family.
        </Text>
        <TouchableOpacity style={styles.startButton}>
          <Text style={styles.startButtonText}>Start Recording</Text>
        </TouchableOpacity>
      </View>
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e0c068',
    marginBottom: 24,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 100,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  emptyDescription: {
    fontSize: 14,
    color: '#aaa',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  startButton: {
    backgroundColor: '#e0c068',
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 32,
  },
  startButtonText: {
    color: '#1a1a2e',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
