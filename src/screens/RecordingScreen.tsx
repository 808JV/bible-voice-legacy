import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

type RecordingState = 'idle' | 'recording' | 'paused' | 'review';

export default function RecordingScreen() {
  const [state, setState] = useState<RecordingState>('idle');
  const [elapsed, setElapsed] = useState(0);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recording Studio</Text>
      <Text style={styles.passageHint}>
        Select a passage from the Bible tab to begin recording
      </Text>

      <View style={styles.timerContainer}>
        <Text style={styles.timer}>{formatTime(elapsed)}</Text>
        <Text style={styles.stateLabel}>
          {state === 'idle' && 'Ready'}
          {state === 'recording' && 'Recording...'}
          {state === 'paused' && 'Paused'}
          {state === 'review' && 'Review'}
        </Text>
      </View>

      {/* Waveform placeholder */}
      <View style={styles.waveformPlaceholder}>
        <View style={styles.waveformBar} />
        <View style={[styles.waveformBar, { height: 40 }]} />
        <View style={[styles.waveformBar, { height: 60 }]} />
        <View style={[styles.waveformBar, { height: 30 }]} />
        <View style={[styles.waveformBar, { height: 50 }]} />
        <View style={[styles.waveformBar, { height: 20 }]} />
        <View style={[styles.waveformBar, { height: 45 }]} />
        <View style={[styles.waveformBar, { height: 35 }]} />
        <View style={[styles.waveformBar, { height: 55 }]} />
        <View style={[styles.waveformBar, { height: 25 }]} />
      </View>

      <View style={styles.controls}>
        {state === 'idle' && (
          <TouchableOpacity
            style={styles.recordButton}
            onPress={() => setState('recording')}
          >
            <View style={styles.recordDot} />
          </TouchableOpacity>
        )}

        {state === 'recording' && (
          <View style={styles.activeControls}>
            <TouchableOpacity
              style={styles.controlButton}
              onPress={() => setState('paused')}
            >
              <Text style={styles.controlText}>Pause</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.controlButton, styles.stopButton]}
              onPress={() => setState('review')}
            >
              <Text style={styles.controlText}>Stop</Text>
            </TouchableOpacity>
          </View>
        )}

        {state === 'paused' && (
          <View style={styles.activeControls}>
            <TouchableOpacity
              style={styles.controlButton}
              onPress={() => setState('recording')}
            >
              <Text style={styles.controlText}>Resume</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.controlButton, styles.stopButton]}
              onPress={() => setState('review')}
            >
              <Text style={styles.controlText}>Stop</Text>
            </TouchableOpacity>
          </View>
        )}

        {state === 'review' && (
          <View style={styles.activeControls}>
            <TouchableOpacity
              style={styles.controlButton}
              onPress={() => setState('idle')}
            >
              <Text style={styles.controlText}>Discard</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.controlButton, styles.saveButton]}
            >
              <Text style={styles.controlText}>Save</Text>
            </TouchableOpacity>
          </View>
        )}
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
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e0c068',
    marginBottom: 8,
  },
  passageHint: {
    fontSize: 14,
    color: '#aaa',
    textAlign: 'center',
    marginBottom: 40,
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  timer: {
    fontSize: 64,
    fontWeight: '200',
    color: '#fff',
    fontVariant: ['tabular-nums'],
  },
  stateLabel: {
    fontSize: 14,
    color: '#e0c068',
    marginTop: 8,
  },
  waveformPlaceholder: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 80,
    gap: 6,
    marginBottom: 60,
  },
  waveformBar: {
    width: 6,
    height: 20,
    backgroundColor: '#e0c068',
    borderRadius: 3,
    opacity: 0.4,
  },
  controls: {
    alignItems: 'center',
  },
  recordButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: '#e0c068',
    justifyContent: 'center',
    alignItems: 'center',
  },
  recordDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#e05050',
  },
  activeControls: {
    flexDirection: 'row',
    gap: 20,
  },
  controlButton: {
    backgroundColor: '#2a2a4a',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 28,
  },
  stopButton: {
    backgroundColor: '#5a2020',
  },
  saveButton: {
    backgroundColor: '#205a30',
  },
  controlText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
