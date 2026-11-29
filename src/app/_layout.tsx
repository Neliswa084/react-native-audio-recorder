import { Stack } from 'expo-router';
import { VoiceNotesProvider } from '../context/VoiceNotesContext';

export default function RootLayout() {
  return (
    <VoiceNotesProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </VoiceNotesProvider>
  );
}