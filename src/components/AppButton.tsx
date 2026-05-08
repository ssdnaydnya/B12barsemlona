import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, ViewStyle } from "react-native";

import { theme } from "../theme";

type AppButtonProps = {
  title: string;
  icon?: keyof typeof Ionicons.glyphMap;
  variant?: "primary" | "secondary" | "danger" | "ghost";
  onPress: () => void;
  style?: ViewStyle;
};

export function AppButton({ title, icon, variant = "primary", onPress, style }: AppButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && styles.pressed,
        style
      ]}
    >
      {icon ? <Ionicons name={icon} size={18} color={variant === "primary" ? theme.colors.black : theme.colors.text} /> : null}
      <Text style={[styles.text, variant === "primary" && styles.primaryText]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    borderRadius: theme.radius.sm,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: theme.spacing.md
  },
  primary: {
    backgroundColor: theme.colors.neon
  },
  secondary: {
    backgroundColor: theme.colors.surfaceElevated,
    borderWidth: 1,
    borderColor: theme.colors.border
  },
  danger: {
    backgroundColor: theme.colors.danger
  },
  ghost: {
    backgroundColor: "transparent"
  },
  text: {
    color: theme.colors.text,
    fontWeight: "800",
    fontSize: 15
  },
  primaryText: {
    color: theme.colors.black
  },
  pressed: {
    opacity: 0.78,
    transform: [{ scale: 0.98 }]
  }
});
