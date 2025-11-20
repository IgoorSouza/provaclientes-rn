import { StyleSheet, Text, View } from "react-native";

interface DetailRowParams {
  label: string;
  value: string;
  highlight?: boolean;
}

export default function DetailRow({
  label,
  value,
  highlight,
}: DetailRowParams) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}:</Text>
      <Text style={[styles.value, highlight && styles.highlightValue]}>
        {value || "N/A"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#555",
  },
  value: {
    fontSize: 16,
    color: "#333",
    maxWidth: "60%",
    textAlign: "right",
  },
  highlightValue: {
    fontWeight: "bold",
    color: "#28a745",
  },
});
