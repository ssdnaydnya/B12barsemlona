import { Image, StyleSheet, Text, View } from "react-native";

import { theme } from "../theme";
import { UserProfile } from "../types";
import { AppButton } from "./AppButton";
import { Stars } from "./Stars";

type PlayerInviteCardProps = {
  player: UserProfile;
  onInvite: () => void;
};

export function PlayerInviteCard({ player, onInvite }: PlayerInviteCardProps) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: player.photo }} style={styles.avatar} />
      <View style={styles.info}>
        <Text style={[styles.name, player.isAdmin && styles.adminName]}>{player.name}</Text>
        <Text style={styles.meta}>
          {player.positions.primary} • {player.level}
        </Text>
        <Stars value={player.rating} />
      </View>
      <AppButton title="Mandar Convite" icon="send" onPress={onInvite} style={styles.button} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.sm
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: theme.colors.surfaceElevated
  },
  info: {
    flex: 1,
    gap: 3
  },
  name: {
    color: theme.colors.text,
    fontWeight: "900",
    fontSize: 16
  },
  adminName: {
    color: theme.colors.admin,
    textShadowColor: "rgba(0, 0, 0, 0.35)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2
  },
  meta: {
    color: theme.colors.muted
  },
  button: {
    minHeight: 42
  }
});
