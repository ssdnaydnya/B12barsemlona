import { StyleSheet, Text, View } from "react-native";

import { theme } from "../theme";

export function Stars({ value }: { value: number }) {
  const full = Math.round(value);
  return (
    <View style={styles.row}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Text key={index} style={index < full ? styles.active : styles.inactive}>
          ★
        </Text>
      ))}
      <Text style={styles.value}>{value.toFixed(1)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2
  },
  active: {
    color: theme.colors.warning,
    fontSize: 15
  },
  inactive: {
    color: theme.colors.border,
    fontSize: 15
  },
  value: {
    color: theme.colors.text,
    fontWeight: "800",
    marginLeft: 5
  }
});
