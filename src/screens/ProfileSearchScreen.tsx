import { useMemo, useState } from "react";
import { Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { AppButton } from "../components/AppButton";
import { Screen } from "../components/Screen";
import { SectionHeader } from "../components/SectionHeader";
import { SymbolAvatar, VerifiedBadge } from "../components/SymbolAvatar";
import { useAuth } from "../state/AuthContext";
import { theme } from "../theme";
import { UserProfile } from "../types";

export function ProfileSearchScreen() {
  const { user, allUsers, setAdminStatus } = useAuth();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<UserProfile | null>(null);
  const results = useMemo(() => filterUsers(allUsers, search), [allUsers, search]);
  const isOwnerSelected = selected?.name.toLowerCase().includes("matheusinho");

  return (
    <Screen>
      <SectionHeader eyebrow="Elenco B12" title="Procurar Perfis" />
      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder="Pesquisar perfil"
        placeholderTextColor={theme.colors.muted}
        style={styles.input}
      />

      {selected ? (
        <View style={styles.details}>
          <View style={styles.detailsHeader}>
            {selected.photo ? (
              <Image source={{ uri: selected.photo }} style={styles.detailPhoto} />
            ) : (
              <SymbolAvatar position={selected.positions.primary} size={74} />
            )}
            <View style={styles.detailsInfo}>
              <View style={styles.nameRow}>
                <Text style={[styles.detailsTitle, selected.isAdmin && styles.adminName]}>{selected.name}</Text>
                {(selected.isVerified || isOwnerSelected) ? <VerifiedBadge /> : null}
              </View>
              {selected.isAdmin ? <Text style={styles.adminTag}>Barsenlona Admin</Text> : null}
              {isOwnerSelected ? <Text style={styles.ownerLabel}>Dono do aplicativo</Text> : null}
              <Text style={styles.meta}>Posição: {selected.positions.primary}</Text>
              <Text style={styles.meta}>Celular: {selected.phone}</Text>
              <Text style={styles.meta}>{selected.isAdmin ? "Administrador" : "Jogador"}</Text>
            </View>
          </View>

          <View style={styles.profileBio}>
            <Text style={styles.profileSection}>Bio</Text>
            <Text style={styles.bio}>{selected.bio}</Text>
          </View>

          {!isOwnerSelected ? (
            <View style={styles.profileStats}>
              <View style={styles.metric}>
                <Text style={styles.metricValue}>{selected.rating.toFixed(1)}</Text>
                <Text style={styles.metricLabel}>Nota média</Text>
              </View>
              <View style={styles.metric}>
                <Text style={styles.metricValue}>{selected.totalGames}</Text>
                <Text style={styles.metricLabel}>Total de jogos</Text>
              </View>
              <View style={styles.metric}>
                <Text style={styles.metricValue}>{selected.badges.length}</Text>
                <Text style={styles.metricLabel}>Badges</Text>
              </View>
            </View>
          ) : null}

          {!isOwnerSelected && selected.badges.length > 0 ? (
            <View style={styles.badgesRow}>
              <Text style={styles.profileSection}>Badges</Text>
              <View style={styles.badges}>
                {selected.badges.map((badge) => (
                  <Text key={badge} style={styles.badge}>{badge}</Text>
                ))}
              </View>
            </View>
          ) : null}

          {user?.isAdmin ? (
            selected.isAdmin ? (
              <AppButton
                title="Retirar adm"
                icon="shield-outline"
                variant="danger"
                onPress={() => {
                  setAdminStatus(selected.uid, false);
                  setSelected({ ...selected, isAdmin: false, isVerified: false });
                }}
              />
            ) : (
              <AppButton
                title="Tornar essa pessoa administradora"
                icon="shield-checkmark"
                onPress={() => {
                  setAdminStatus(selected.uid, true);
                  setSelected({ ...selected, isAdmin: true, isVerified: true });
                }}
              />
            )
          ) : null}

          <Text onPress={() => setSelected(null)} style={styles.close}>Fechar</Text>
        </View>
      ) : null}

      {results.map((player) => (
        <Pressable key={player.uid} style={styles.row} onPress={() => setSelected(player)}>
          <SymbolAvatar position={player.positions.primary} size={52} />
          <View style={styles.info}>
            <View style={styles.nameRow}>
              <Text style={[styles.name, player.isAdmin && styles.adminName]}>{player.name}</Text>
              {player.isVerified ? <VerifiedBadge /> : null}
            </View>
            <Text style={styles.meta}>Posição: {player.positions.primary} {player.isAdmin ? "• Admin" : ""}</Text>
          </View>
          <Text style={styles.more}>Abrir perfil</Text>
        </Pressable>
      ))}
    </Screen>
  );
}

function filterUsers(users: UserProfile[], search: string) {
  const term = search.trim().toLowerCase();
  if (!term) return users;
  return users.filter((user) => user.name.toLowerCase().includes(term));
}

const styles = StyleSheet.create({
  input: {
    minHeight: 52,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    color: theme.colors.text,
    paddingHorizontal: theme.spacing.md,
    fontSize: 16
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md
  },
  info: {
    flex: 1
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap"
  },
  name: {
    color: theme.colors.text,
    fontWeight: "900",
    fontSize: 17
  },
  adminName: {
    color: theme.colors.admin,
    textShadowColor: "rgba(0, 0, 0, 0.35)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2
  },
  meta: {
    color: theme.colors.muted,
    marginTop: 3
  },
  more: {
    color: theme.colors.neon,
    fontWeight: "900"
  },
  details: {
    backgroundColor: theme.colors.surfaceElevated,
    borderWidth: 1,
    borderColor: theme.colors.neon,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    gap: theme.spacing.md
  },
  detailsHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md
  },
  detailsInfo: {
    flex: 1
  },
  detailsTitle: {
    color: theme.colors.text,
    fontWeight: "900",
    fontSize: 22
  },
  ownerLabel: {
    marginTop: 4,
    color: theme.colors.neon,
    fontWeight: "700"
  },
  detailPhoto: {
    width: 74,
    height: 74,
    borderRadius: 20,
    marginRight: theme.spacing.md
  },
  profileBio: {
    marginTop: theme.spacing.md,
    gap: theme.spacing.xs
  },
  profileSection: {
    color: theme.colors.text,
    fontWeight: "900"
  },
  bio: {
    color: theme.colors.muted,
    lineHeight: 20
  },
  profileStats: {
    flexDirection: "row",
    gap: theme.spacing.sm,
    marginTop: theme.spacing.md
  },
  metric: {
    flex: 1,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border
  },
  metricValue: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: "900"
  },
  metricLabel: {
    color: theme.colors.muted,
    marginTop: 4
  },
  badgesRow: {
    marginTop: theme.spacing.md,
    gap: theme.spacing.xs
  },
  badges: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.xs
  },
  badge: {
    color: theme.colors.neon,
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    borderColor: theme.colors.border
  },
  adminTag: {
    marginTop: 4,
    color: theme.colors.admin,
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase"
  },
  close: {
    color: theme.colors.muted,
    fontWeight: "900"
  }
});
