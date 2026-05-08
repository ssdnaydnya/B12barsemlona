import { StyleSheet, Text, View } from "react-native";

import { theme } from "../theme";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  action?: string;
};

export function SectionHeader({ eyebrow, title, action }: SectionHeaderProps) {
  return (
    <View style={styles.container}>
      <View>
        {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
        <Text style={styles.title}>{title}</Text>
      </View>
      {action ? <Text style={styles.action}>{action}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: theme.spacing.md
  },
  eyebrow: {
    color: theme.colors.neon,
    fontWeight: "900",
    textTransform: "uppercase",
    fontSize: 12
  },
  title: {
    color: theme.colors.text,
    fontSize: 28,
    fontWeight: "900"
  },
  action: {
    color: theme.colors.muted,
    fontWeight: "700"
  }
});
