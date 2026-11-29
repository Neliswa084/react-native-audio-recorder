import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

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
};

const VoiceNotesContext = createContext<VoiceNotesType>({} as VoiceNotesType);
export const useVoiceNotes = () => useContext(VoiceNotesContext);

export function VoiceNotesProvider({ children }: { children: ReactNode }) {
  const [notes, setNotes] = useState<VoiceNote[]>([]);

  // when the app opens, load the saved voice notes
  useEffect(() => {
    async function loadNotes() {
      const saved = await AsyncStorage.getItem('voice_notes');
      if (saved) setNotes(JSON.parse(saved));
    }
    loadNotes();
  }, []);

  // saves the list in state and in AsyncStorage
  async function saveNotes(list: VoiceNote[]) {
    setNotes(list);
    await AsyncStorage.setItem('voice_notes', JSON.stringify(list));
  }

  async function addNote(uri: string, durationMillis: number) {
    const newNote: VoiceNote = {
      id: Date.now().toString(),
      name: 'Voice note ' + (notes.length + 1),
      uri,
      dateAdded: new Date().toISOString(),
      durationMillis,
    };
    await saveNotes([newNote, ...notes]);
  }

  return (
    <VoiceNotesContext.Provider value={{ notes, addNote }}>
      {children}
    </VoiceNotesContext.Provider>
  );
}