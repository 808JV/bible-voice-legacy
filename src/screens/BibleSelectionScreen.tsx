import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SectionList,
} from 'react-native';
import { BibleBook } from '../types';

const BIBLE_BOOKS: BibleBook[] = [
  { id: 'gen', name: 'Genesis', chapters: 50, testament: 'old' },
  { id: 'exo', name: 'Exodus', chapters: 40, testament: 'old' },
  { id: 'lev', name: 'Leviticus', chapters: 27, testament: 'old' },
  { id: 'num', name: 'Numbers', chapters: 36, testament: 'old' },
  { id: 'deu', name: 'Deuteronomy', chapters: 34, testament: 'old' },
  { id: 'jos', name: 'Joshua', chapters: 24, testament: 'old' },
  { id: 'jdg', name: 'Judges', chapters: 21, testament: 'old' },
  { id: 'rut', name: 'Ruth', chapters: 4, testament: 'old' },
  { id: 'psa', name: 'Psalms', chapters: 150, testament: 'old' },
  { id: 'pro', name: 'Proverbs', chapters: 31, testament: 'old' },
  { id: 'isa', name: 'Isaiah', chapters: 66, testament: 'old' },
  { id: 'mat', name: 'Matthew', chapters: 28, testament: 'new' },
  { id: 'mrk', name: 'Mark', chapters: 16, testament: 'new' },
  { id: 'luk', name: 'Luke', chapters: 24, testament: 'new' },
  { id: 'jhn', name: 'John', chapters: 21, testament: 'new' },
  { id: 'act', name: 'Acts', chapters: 28, testament: 'new' },
  { id: 'rom', name: 'Romans', chapters: 16, testament: 'new' },
  { id: '1co', name: '1 Corinthians', chapters: 16, testament: 'new' },
  { id: 'eph', name: 'Ephesians', chapters: 6, testament: 'new' },
  { id: 'php', name: 'Philippians', chapters: 4, testament: 'new' },
  { id: 'rev', name: 'Revelation', chapters: 22, testament: 'new' },
];

export default function BibleSelectionScreen() {
  const [selectedBook, setSelectedBook] = useState<BibleBook | null>(null);

  const sections = [
    {
      title: 'Old Testament',
      data: BIBLE_BOOKS.filter((b) => b.testament === 'old'),
    },
    {
      title: 'New Testament',
      data: BIBLE_BOOKS.filter((b) => b.testament === 'new'),
    },
  ];

  if (selectedBook) {
    const chapters = Array.from({ length: selectedBook.chapters }, (_, i) => i + 1);
    return (
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setSelectedBook(null)}
        >
          <Text style={styles.backText}>Back to Books</Text>
        </TouchableOpacity>
        <Text style={styles.bookTitle}>{selectedBook.name}</Text>
        <Text style={styles.chapterPrompt}>Select a chapter to record</Text>
        <FlatList
          data={chapters}
          numColumns={5}
          keyExtractor={(item) => item.toString()}
          contentContainerStyle={styles.chapterGrid}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.chapterButton}>
              <Text style={styles.chapterText}>{item}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.screenTitle}>Select a Book</Text>
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionHeader}>{section.title}</Text>
        )}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.bookItem}
            onPress={() => setSelectedBook(item)}
          >
            <Text style={styles.bookName}>{item.name}</Text>
            <Text style={styles.bookChapters}>{item.chapters} chapters</Text>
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
  screenTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e0c068',
    marginBottom: 16,
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: '600',
    color: '#aaa',
    backgroundColor: '#1a1a2e',
    paddingVertical: 8,
    marginTop: 8,
  },
  bookItem: {
    backgroundColor: '#2a2a4a',
    borderRadius: 10,
    padding: 16,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bookName: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  bookChapters: {
    fontSize: 13,
    color: '#aaa',
  },
  backButton: {
    marginBottom: 16,
  },
  backText: {
    color: '#e0c068',
    fontSize: 16,
  },
  bookTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#e0c068',
    marginBottom: 8,
  },
  chapterPrompt: {
    fontSize: 14,
    color: '#aaa',
    marginBottom: 20,
  },
  chapterGrid: {
    paddingBottom: 40,
  },
  chapterButton: {
    backgroundColor: '#2a2a4a',
    borderRadius: 10,
    width: 56,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 6,
  },
  chapterText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
