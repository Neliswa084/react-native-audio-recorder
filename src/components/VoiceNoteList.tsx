import { FlatList, Text, StyleSheet } from 'react-native';
import { useVoiceNotes } from '../context/VoiceNotesContext';
import VoiceNoteItem from './VoiceNoteItem';
import Recorder from './Recorder';
import { colors } from '../theme';

export default function VoiceNoteList() {
  const { notes } = useVoiceNotes();

  return (
    <FlatList
      data={notes}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <VoiceNoteItem note={item} />}
      ListHeaderComponent={<Recorder />}
      ListEmptyComponent={<Text style={styles.empty}>No voice notes yet.</Text>}
    />
  );
}

const styles = StyleSheet.create({
  empty: { textAlign: 'center', color: colors.grey, marginTop: 10 },
});