import { StyleSheet, Text, View } from "react-native";
import { GPSData } from "@/types/location";
import { formatIndonesianTimestamp } from "@/utils/dateFormatter";
import { formatCoordinatesDMS } from "@/utils/coordinateFormatter";

type Props = { gps: GPSData | null; capturedAt: Date; note?: string };

export default function TimestampOverlay({ gps, capturedAt, note = "" }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.line}>{formatIndonesianTimestamp(capturedAt)}</Text>
      <Text style={styles.line}>
        {gps ? formatCoordinatesDMS(gps.latitude, gps.longitude) : "Koordinat GPS tidak tersedia"}
      </Text>
      <Text style={styles.line}>{gps?.address || "Alamat tidak tersedia"}</Text>
      {!!note.trim() && <Text style={styles.line}>Catatan: {note.trim()}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    right: 20,
    bottom: 22,
    maxWidth: "88%",
    alignItems: "flex-end",
    gap: 3
  },
  line: {
    color: "#FFFFFF",
    fontSize: 11,
    lineHeight: 15,
    fontWeight: "600",
    textAlign: "right",
    textShadowColor: "rgba(0,0,0,0.9)",
    textShadowRadius: 4,
    textShadowOffset: { width: 1, height: 1 }
  }
});
