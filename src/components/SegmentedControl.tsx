import { Pressable, StyleSheet, Text, View } from "react-native";

import { theme } from "../theme";

type SegmentedControlProps<T extends string> = {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
};

export function SegmentedControl<T extends string>({ options, value, onChange }: SegmentedControlProps<T>) {
  return (
    <View style={styles.container}>
      {options.map((option) => (
        <Pressable key={option} onPress={() => onChange(option)} style={[styles.option, option === value && styles.active]}>
          <Text style={[styles.text, option === value && styles.activeText]}>{option}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8
  },
  option: {
    minHeight: 38,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.surface
  },
  active: {
    backgroundColor: theme.colors.neon,
    borderColor: theme.colors.neon
  },
  text: {
    color: theme.colors.text,
    fontWeight: "800"
  },
  activeText: {
    color: theme.colors.black
  }
});
