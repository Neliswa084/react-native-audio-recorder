import { useState } from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import { useVoiceNotes } from '../context/VoiceNotesContext';
import VoiceNoteItem from './VoiceNoteItem';
import Recorder from './Recorder';
import Input from './Input';
import { colors } from '../theme';

export default function VoiceNoteList() {
  const { notes } = useVoiceNotes();
  const [search, setSearch] = useState('');

  // keep only the notes whose name contains what was typed
  const shown = notes.filter((n) => n.name.toLowerCase().includes(search.toLowerCase().trim()));

  const header = (
    <View>
      <Recorder />
      <View style={styles.search}>
        <Input
          label="Search voice notes"
          value={search}
          onChangeText={setSearch}
          placeholder="Type a name"
        />
      </View>
    </View>
  );

  return (
    <FlatList
      data={shown}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <VoiceNoteItem note={item} />}
      ListHeaderComponent={header}
      ListEmptyComponent={
        <Text style={styles.empty}>{search ? 'No voice notes match your search.' : 'No voice notes yet.'}</Text>
      }
      keyboardShouldPersistTaps="handled"
    />
  );
}

const styles = StyleSheet.create({
  search: { paddingHorizontal: 24 },
  empty: { textAlign: 'center', color: colors.grey, marginTop: 10 },
});