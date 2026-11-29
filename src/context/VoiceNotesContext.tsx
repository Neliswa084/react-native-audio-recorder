import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { File } from 'expo-file-system';

export type VoiceNote = {
  id: string;
  name: string;
  uri: string;
  dateAdded: string;
  durationMillis: number;
};

type VoiceNotesType = {
  notes: VoiceNote[];
  addNote: (uri: string, durationMillis: number) => Promise<void>;
  renameNote: (id: string, name: string) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
};

const VoiceNotesContext = createContext<VoiceNotesType>({} as VoiceNotesType);
export const useVoiceNotes = () => useContext(VoiceNotesContext);

export function VoiceNotesProvider({ children }: { children: ReactNode }) {
  const [notes, setNotes] = useState<VoiceNote[]>([]);

  useEffect(() => {
    async function loadNotes() {
      const saved = await AsyncStorage.getItem('voice_notes');
      if (saved) setNotes(JSON.parse(saved));
    }
    loadNotes();
  }, []);

  async function saveNotes(list: VoiceNote[]) {
    setNotes(list);
    await AsyncStorage.setItem('voice_notes', JSON.stringify(list));
  }

  async function addNote(uri: string, durationMillis: number) {
    const newNote = {
      id: Date.now().toString(),
      name: 'Voice note ' + (notes.length + 1),
      uri: uri,
      dateAdded: new Date().toISOString(),
      durationMillis: durationMillis,
    };
    await saveNotes([newNote, ...notes]);
  }

  async function renameNote(id: string, name: string) {
    const updated = notes.map((n) => (n.id === id ? { ...n, name: name.trim() } : n));
    await saveNotes(updated);
  }

  async function deleteNote(id: string) {
    const note = notes.find((n) => n.id === id);

    // delete the audio file from the phone as well
    if (note) {
      try {
        new File(note.uri).delete();
      } catch (error) {
        console.log('Could not delete the file', error);
      }
    }

    await saveNotes(notes.filter((n) => n.id !== id));
  }

  return (
    <VoiceNotesContext.Provider value={{ notes, addNote, renameNote, deleteNote }}>
      {children}
    </VoiceNotesContext.Provider>
  );
}