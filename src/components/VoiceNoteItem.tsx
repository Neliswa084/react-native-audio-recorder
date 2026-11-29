import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAudioPlayer, useAudioPlayerStatus, setAudioModeAsync } from 'expo-audio';
import { VoiceNote } from '../context/VoiceNotesContext';
import { formatTime } from '../formatTime';
import { colors } from '../theme';

export default function VoiceNoteItem({ note }: { note: VoiceNote }) {
  const player = useAudioPlayer(note.uri);
  const status = useAudioPlayerStatus(player);

  async function handlePlay() {
    if (status.playing) {
      player.pause();
      return;
    }

    await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: false });

    // if it reached the end, go back to the start first
    if (status.duration > 0 && status.currentTime >= status.duration) {
      await player.seekTo(0);
    }
    player.play();
  }

  return (
    <View style={styles.card}>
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
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 14,
    marginHorizontal: 24,
    marginBottom: 10,
  },
  info: { marginLeft: 14 },
  name: { fontSize: 16, fontWeight: '600', color: colors.text },
  small: { fontSize: 13, color: colors.grey, marginTop: 2 },
});