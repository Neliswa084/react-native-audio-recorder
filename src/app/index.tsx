import { SafeAreaView } from 'react-native-safe-area-context';
import VoiceNoteList from '../components/VoiceNoteList';
import { colors } from '../theme';

export default function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <VoiceNoteList />
    </SafeAreaView>
  );
}