// User & Authentication
export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  createdAt: Date;
}

// Bible structure
export interface BibleBook {
  id: string;
  name: string;
  chapters: number;
  testament: 'old' | 'new';
}

export interface BiblePassage {
  book: string;
  chapter: number;
  verseStart: number;
  verseEnd: number;
  text: string;
}

// Recording
export interface Recording {
  id: string;
  userId: string;
  passage: BiblePassage;
  audioUri: string;
  duration: number;
  createdAt: Date;
  status: 'draft' | 'complete';
}

// Audiobook
export interface Audiobook {
  id: string;
  title: string;
  description: string;
  coverImageUri?: string;
  creatorId: string;
  creatorName: string;
  recordings: string[]; // Recording IDs
  sharedWith: string[]; // User IDs
  createdAt: Date;
  updatedAt: Date;
}

// Navigation
export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  BibleSelection: undefined;
  Recording: undefined;
  MyBooks: undefined;
};
