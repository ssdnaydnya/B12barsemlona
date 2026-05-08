import { useEffect, useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { AppButton } from "../components/AppButton";
import { Screen } from "../components/Screen";
import { SectionHeader } from "../components/SectionHeader";
import { VerifiedBadge } from "../components/SymbolAvatar";
import { useAuth } from "../state/AuthContext";
import { theme } from "../theme";
import { UserProfile } from "../types";

export function FinesScreen() {
  const { user, allUsers, updateFineValue } = useAuth();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<UserProfile | null>(null);
  const [fineDraft, setFineDraft] = useState("0");
  const results = useMemo(() => filterUsers(allUsers, search), [allUsers, search]);

  useEffect(() => {
    if (selected) {
      const fresh = allUsers.find((item) => item.uid === selected.uid);
      if (fresh) {
        setSelected(fresh);
        setFineDraft(String(fresh.fineValue));
      }
    }
  }, [allUsers, selected?.uid]);

  if (!user?.isAdmin) {
    return (
      <Screen>
        <SectionHeader eyebrow="Restrito" title="Multa Valores" />
        <View style={styles.locked}>
          <Text style={styles.lockedTitle}>Acesso apenas para administradores</Text>
          <Text style={styles.lockedText}>Somente admins podem pesquisar jogadores, ver e editar valores de multa.</Text>
        </View>
      </Screen>
    );
  }

  function saveFine() {
    if (!selected) return;
    const parsed = Number(fineDraft.replace(",", "."));
    updateFineValue(selected.uid, Number.isFinite(parsed) ? Math.max(parsed, 0) : 0);
  }

  return (
    <Screen>
      <SectionHeader eyebrow="Área admin" title="Multa Valores" />
      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder="Pesquisar jogador"
        placeholderTextColor={theme.colors.muted}
        style={styles.input}
      />

      {selected ? (
        <View style={styles.details}>
          <View style={styles.nameRow}>
            <Text style={styles.detailsTitle}>{selected.name}</Text>
            {selected.isVerified ? <VerifiedBadge /> : null}
          </View>
          <Text style={styles.meta}>{selected.positions.primary}</Text>
          <Text style={styles.fine}>Valor atual: {selected.fineValue} reais</Text>
          <TextInput
            value={fineDraft}
            onChangeText={setFineDraft}
            keyboardType="numeric"
            placeholder="0"
            placeholderTextColor={theme.colors.muted}
            style={styles.input}
          />
          <AppButton title="Salvar multa" icon="save" onPress={saveFine} />
          <Text onPress={() => setSelected(null)} style={styles.close}>Fechar</Text>
        </View>
      ) : null}

      {results.map((player) => (
        <Pressable key={player.uid} style={styles.row} onPress={() => setSelected(player)}>
          <View style={styles.info}>
            <View style={styles.nameRow}>
              <Text style={[styles.name, player.isAdmin && styles.adminName]}>{player.name}</Text>
              {player.isVerified ? <VerifiedBadge /> : null}
            </View>
            <Text style={styles.meta}>{player.positions.primary} • Multa {player.fineValue} reais</Text>
          </View>
          <Text style={styles.more}>Ver mais</Text>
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
  locked: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    gap: theme.spacing.sm
  },
  lockedTitle: {
    color: theme.colors.text,
    fontWeight: "900",
    fontSize: 22
  },
  lockedText: {
    color: theme.colors.muted,
    lineHeight: 22
  },
  row: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md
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
    gap: theme.spacing.sm
  },
  detailsTitle: {
    color: theme.colors.text,
    fontWeight: "900",
    fontSize: 22
  },
  fine: {
    color: theme.colors.neon,
    fontWeight: "900",
    fontSize: 20
  },
  close: {
    color: theme.colors.muted,
    fontWeight: "900"
  }
});
