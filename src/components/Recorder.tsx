import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  useAudioRecorder,
  useAudioRecorderState,
  AudioModule,
  RecordingPresets,
  setAudioModeAsync,
} from 'expo-audio';
import { useVoiceNotes } from '../context/VoiceNotesContext';
import { formatTime } from '../formatTime';
import Button from './Button';
import { colors } from '../theme';

// the 'document' folder keeps the file after the app is closed
const options = { ...RecordingPresets.HIGH_QUALITY, directory: 'document' as const };

export default function Recorder() {
  const { notes, addNote } = useVoiceNotes();
  const recorder = useAudioRecorder(options);
  const state = useAudioRecorderState(recorder);
  const [message, setMessage] = useState('');

  async function startRecording() {
    setMessage('');

    // ask for microphone permission
    const permission = await AudioModule.requestRecordingPermissionsAsync();
    if (!permission.granted) {
      setMessage('Microphone permission was denied. Allow it in your phone settings to record.');
      return;
    }

    await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: true });
    await recorder.prepareToRecordAsync();
    recorder.record();
  }

  async function stopRecording() {
    const duration = state.durationMillis;
    await recorder.stop();
    await setAudioModeAsync({ allowsRecording: false });

    // the finished file is available on recorder.uri
    if (recorder.uri) {
      await addNote(recorder.uri, duration);
      setMessage('Voice note saved.');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Voice notes</Text>

      <Text style={styles.timer}>{formatTime(state.durationMillis)}</Text>
      <Text style={styles.status}>{state.isRecording ? 'Recording...' : 'Ready to record'}</Text>

      <Button
        title={state.isRecording ? 'Stop and save' : 'Start recording'}
        onPress={state.isRecording ? stopRecording : startRecording}
        red={state.isRecording}
      />

      {message ? <Text style={styles.message}>{message}</Text> : null}
      <Text style={styles.count}>Saved voice notes: {notes.length}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24 },
  title: { fontSize: 26, fontWeight: '700', color: colors.text },
  timer: { fontSize: 48, fontWeight: '300', color: colors.main, textAlign: 'center', marginTop: 32 },
  status: { fontSize: 15, color: colors.grey, textAlign: 'center', marginBottom: 20 },
  message: { color: colors.main, textAlign: 'center', marginTop: 12 },
  count: { fontSize: 14, color: colors.grey, textAlign: 'center', marginTop: 20 },
});