import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";

import { theme } from "../theme";

type FormFieldProps = TextInputProps & {
  label: string;
};

export function FormField({ label, ...props }: FormFieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        placeholderTextColor={theme.colors.muted}
        selectionColor={theme.colors.neon}
        style={[styles.input, props.multiline && styles.multiline]}
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: 8
  },
  label: {
    color: theme.colors.text,
    fontWeight: "800"
  },
  input: {
    minHeight: 50,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    color: theme.colors.text,
    paddingHorizontal: theme.spacing.md,
    fontSize: 16
  },
  multiline: {
    minHeight: 92,
    paddingTop: theme.spacing.md,
    textAlignVertical: "top"
  }
});
