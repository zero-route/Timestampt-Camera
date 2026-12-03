import { KeyboardAvoidingView, Modal, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS } from "@/constants/theme";

type Props = {
  visible: boolean;
  note: string;
  onChangeNote: (value: string) => void;
  onClose: () => void;
};

export default function SettingsModal({ visible, note, onChangeNote, onClose }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <KeyboardAvoidingView behavior="padding" style={styles.container}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <View style={[styles.panel, { paddingBottom: insets.bottom + 20 }]}>
          <Text style={styles.title}>Pengaturan</Text>
          <Text style={styles.label}>Catatan (opsional)</Text>
          <TextInput
            value={note}
            onChangeText={onChangeNote}
            placeholder="Tulis catatan"
            placeholderTextColor={COLORS.muted}
            maxLength={120}
            returnKeyType="done"
            onSubmitEditing={onClose}
            style={styles.input}
          />
          <Pressable onPress={onClose} style={styles.button}>
            <Text style={styles.buttonText}>Selesai</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "flex-end" },
  backdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)" },
  panel: { backgroundColor: COLORS.surface, padding: 20, gap: 12 },
  title: { color: COLORS.text, fontSize: 18, fontWeight: "700" },
  label: { color: COLORS.muted, fontSize: 14 },
  input: { backgroundColor: COLORS.surfaceAlt, color: COLORS.text, borderRadius: 12, padding: 14, fontSize: 16 },
  button: { backgroundColor: COLORS.accent, borderRadius: 12, padding: 14, alignItems: "center" },
  buttonText: { color: COLORS.text, fontSize: 16, fontWeight: "700" }
});
