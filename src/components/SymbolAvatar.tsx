import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

import { theme } from "../theme";
import { Position } from "../types";

type SymbolAvatarProps = {
  position: Position;
  size?: number;
};

export function SymbolAvatar({ position, size = 52 }: SymbolAvatarProps) {
  const icon = position === "Goleiro" ? "shield-checkmark" : "flash";

  return (
    <View style={[styles.avatar, { width: size, height: size, borderRadius: size / 2 }]}>
      <Ionicons name={icon} size={Math.round(size * 0.48)} color={theme.colors.black} />
    </View>
  );
}

export function VerifiedBadge() {
  return (
    <View style={styles.verified}>
      <Text style={styles.verifiedText}>✓</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.neon,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.16)"
  },
  verified: {
    width: 19,
    height: 19,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1d9bf0",
    marginLeft: 6
  },
  verifiedText: {
    color: theme.colors.white,
    fontSize: 12,
    fontWeight: "900",
    lineHeight: 16
  }
});
