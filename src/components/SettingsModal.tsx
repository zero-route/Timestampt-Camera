import { useEffect, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS } from "@/constants/theme";
import { ManualFields } from "@/types/location";

type Props = {
  visible: boolean;
  note: string;
  manualMode: boolean;
  fields: ManualFields;
  onChangeNote: (value: string) => void;
  onApply: (manualMode: boolean, fields: ManualFields) => string | null;
  onClose: () => void;
};

type FieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  maxLength?: number;
  numeric?: boolean;
  flex?: number;
};

function Field({ label, value, onChange, placeholder, maxLength, numeric, flex = 1 }: FieldProps) {
  return (
    <View style={{ flex, gap: 4 }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={COLORS.muted}
        maxLength={maxLength}
        keyboardType={numeric ? "numbers-and-punctuation" : "default"}
        style={styles.input}
      />
    </View>
  );
}

export default function SettingsModal({
  visible,
  note,
  manualMode,
  fields,
  onChangeNote,
  onApply,
  onClose
}: Props) {
  const insets = useSafeAreaInsets();
  const window = useWindowDimensions();
  const [manual, setManual] = useState(manualMode);
  const [draft, setDraft] = useState(fields);
  const [error, setError] = useState<string | null>(null);
  const source = useRef({ manualMode, fields });
  source.current = { manualMode, fields };

  useEffect(() => {
    if (!visible) return;
    setManual(source.current.manualMode);
    setDraft(source.current.fields);
    setError(null);
  }, [visible]);

  const set = (key: keyof ManualFields) => (value: string) => setDraft((current) => ({ ...current, [key]: value }));

  const finish = () => {
    const message = onApply(manual, draft);
    if (message) {
      setError(message);
      return;
    }
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <KeyboardAvoidingView behavior="padding" style={styles.container}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <View style={[styles.panel, { paddingBottom: insets.bottom + 20, maxHeight: window.height * 0.88 }]}>
          <Text style={styles.title}>Pengaturan</Text>
          <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
            <Text style={styles.label}>Catatan (opsional)</Text>
            <TextInput
              value={note}
              onChangeText={onChangeNote}
              placeholder="Tulis catatan"
              placeholderTextColor={COLORS.muted}
              maxLength={120}
              style={styles.input}
            />

            <Text style={styles.label}>Data foto</Text>
            <View style={styles.segment}>
              <Pressable onPress={() => setManual(false)} style={[styles.option, !manual && styles.optionActive]}>
                <Text style={styles.optionText}>Auto</Text>
              </Pressable>
              <Pressable onPress={() => setManual(true)} style={[styles.option, manual && styles.optionActive]}>
                <Text style={styles.optionText}>Manual</Text>
              </Pressable>
            </View>

            {manual ? (
              <>
                <Text style={styles.label}>Tanggal</Text>
                <View style={styles.row}>
                  <Field label="Hari" value={draft.day} onChange={set("day")} maxLength={2} numeric />
                  <Field label="Bulan" value={draft.month} onChange={set("month")} maxLength={2} numeric />
                  <Field label="Tahun" value={draft.year} onChange={set("year")} maxLength={4} numeric flex={1.4} />
                </View>

                <Text style={styles.label}>Jam</Text>
                <View style={styles.row}>
                  <Field label="Jam" value={draft.hour} onChange={set("hour")} maxLength={2} numeric />
                  <Field label="Menit" value={draft.minute} onChange={set("minute")} maxLength={2} numeric />
                  <Field label="Detik" value={draft.second} onChange={set("second")} maxLength={2} numeric />
                </View>

                <Text style={styles.label}>Koordinat</Text>
                <View style={styles.row}>
                  <Field label="Latitude" value={draft.latitude} onChange={set("latitude")} placeholder="-4.415" numeric />
                  <Field label="Longitude" value={draft.longitude} onChange={set("longitude")} placeholder="119.620" numeric />
                </View>

                <Text style={styles.label}>Lokasi</Text>
                <Field label="Nama jalan" value={draft.street} onChange={set("street")} maxLength={80} />
                <Field label="Kecamatan" value={draft.district} onChange={set("district")} placeholder="Kecamatan Barru" maxLength={60} />
                <Field label="Kabupaten" value={draft.regency} onChange={set("regency")} placeholder="Kabupaten Barru" maxLength={60} />
              </>
            ) : null}

            {error ? <Text style={styles.error}>{error}</Text> : null}
          </ScrollView>
          <Pressable onPress={finish} style={styles.button}>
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
  content: { gap: 10 },
  title: { color: COLORS.text, fontSize: 18, fontWeight: "700" },
  label: { color: COLORS.muted, fontSize: 14 },
  row: { flexDirection: "row", gap: 10 },
  input: { backgroundColor: COLORS.surfaceAlt, color: COLORS.text, borderRadius: 12, padding: 12, fontSize: 16 },
  segment: { flexDirection: "row", backgroundColor: COLORS.surfaceAlt, borderRadius: 12, padding: 4 },
  option: { flex: 1, borderRadius: 9, paddingVertical: 10, alignItems: "center" },
  optionActive: { backgroundColor: COLORS.accent },
  optionText: { color: COLORS.text, fontSize: 15, fontWeight: "700" },
  error: { color: COLORS.danger, fontSize: 14 },
  button: { backgroundColor: COLORS.accent, borderRadius: 12, padding: 14, alignItems: "center" },
  buttonText: { color: COLORS.text, fontSize: 16, fontWeight: "700" }
});
