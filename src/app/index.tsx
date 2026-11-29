import { SafeAreaView } from 'react-native-safe-area-context';
import Recorder from '../components/Recorder';
import { colors } from '../theme';

export default function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <Recorder />
    </SafeAreaView>
  );
}