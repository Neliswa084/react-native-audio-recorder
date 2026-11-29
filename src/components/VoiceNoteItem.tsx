import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAudioPlayer, useAudioPlayerStatus, setAudioModeAsync } from 'expo-audio';
import { VoiceNote, useVoiceNotes } from '../context/VoiceNotesContext';
import { formatTime } from '../formatTime';
import Input from './Input';
import { colors } from '../theme';

export default function VoiceNoteItem({ note }: { note: VoiceNote }) {
  const { renameNote, deleteNote } = useVoiceNotes();
  const player = useAudioPlayer(note.uri);
  const status = useAudioPlayerStatus(player);

  const [renaming, setRenaming] = useState(false);
  const [newName, setNewName] = useState(note.name);
  const [deleting, setDeleting] = useState(false);

  async function handlePlay() {
    if (status.playing) {
      player.pause();
      return;
    }

    await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: false });

    if (status.duration > 0 && status.currentTime >= status.duration) {
      await player.seekTo(0);
    }
    player.play();
  }

  async function handleRename() {
    if (!newName.trim()) return;
    await renameNote(note.id, newName);
    setRenaming(false);
  }

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <Pressable onPress={handlePlay}>
          <Ionicons
            name={status.playing ? 'pause-circle' : 'play-circle'}
            size={44}
            color={colors.main}
          />
        </Pressable>

        <View style={styles.info}>
          <Text style={styles.name}>{note.name}</Text>
          <Text style={styles.small}>{new Date(note.dateAdded).toLocaleString()}</Text>
          <Text style={styles.small}>
            {formatTime(status.currentTime * 1000)} / {formatTime(note.durationMillis)}
          </Text>
        </View>
      </View>

      {renaming ? (
        <View style={styles.bottom}>
          <Input label="New name" value={newName} onChangeText={setNewName} autoCapitalize="sentences" />
          <View style={styles.row}>
            <Pressable style={[styles.button, styles.mainFill]} onPress={handleRename}>
              <Text style={styles.whiteText}>Save</Text>
            </Pressable>
            <Pressable style={styles.button} onPress={() => setRenaming(false)}>
              <Text style={styles.buttonText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      ) : deleting ? (
        <View style={[styles.bottom, styles.row]}>
          <Text style={styles.question}>Delete this voice note?</Text>
          <Pressable style={[styles.button, styles.redFill]} onPress={() => deleteNote(note.id)}>
            <Text style={styles.whiteText}>Yes</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={() => setDeleting(false)}>
            <Text style={styles.buttonText}>Cancel</Text>
          </Pressable>
        </View>
      ) : (
        <View style={[styles.bottom, styles.row]}>
          <Pressable style={[styles.button, styles.mainOutline]} onPress={() => setRenaming(true)}>
            <Ionicons name="pencil-outline" size={16} color={colors.main} />
            <Text style={styles.mainText}>Rename</Text>
          </Pressable>
          <Pressable style={[styles.button, styles.redOutline]} onPress={() => setDeleting(true)}>
            <Ionicons name="trash-outline" size={16} color={colors.red} />
            <Text style={styles.redText}>Delete</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 14,
    marginHorizontal: 24,
    marginBottom: 10,
  },
  top: { flexDirection: 'row', alignItems: 'center' },
  info: { marginLeft: 14 },
  name: { fontSize: 16, fontWeight: '600', color: colors.text },
  small: { fontSize: 13, color: colors.grey, marginTop: 2 },
  bottom: { marginTop: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  question: { fontSize: 14, color: colors.text, marginRight: 4 },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  buttonText: { fontSize: 14, color: colors.text },
  mainOutline: { borderColor: colors.main },
  mainText: { fontSize: 14, color: colors.main },
  mainFill: { backgroundColor: colors.main, borderColor: colors.main },
  redOutline: { borderColor: colors.red },
  redText: { fontSize: 14, color: colors.red },
  redFill: { backgroundColor: colors.red, borderColor: colors.red },
  whiteText: { fontSize: 14, color: '#fff' },
});