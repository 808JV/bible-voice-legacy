// App-wide color palette
export const COLORS = {
  background: '#1a1a2e',
  surface: '#2a2a4a',
  border: '#3a3a5a',
  primary: '#e0c068',
  primaryDark: '#c4a44a',
  text: '#ffffff',
  textSecondary: '#aaaaaa',
  error: '#e05050',
  success: '#50c070',
  tabBar: '#16162a',
} as const;

// Audio recording settings
export const AUDIO_CONFIG = {
  sampleRate: 44100,
  numberOfChannels: 1,
  bitRate: 128000,
} as const;
