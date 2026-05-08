import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { Screen } from "../components/Screen";
import { SectionHeader } from "../components/SectionHeader";
import { SymbolAvatar, VerifiedBadge } from "../components/SymbolAvatar";
import { useAuth } from "../state/AuthContext";
import { theme } from "../theme";
import { UserProfile } from "../types";

export function RankingPlayersScreen() {
  const { allUsers, user, updateStats, setBestGoalkeeperOfMonth } = useAuth();
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = useMemo(
    () => allUsers.find((player) => player.uid === selectedId) ?? null,
    [allUsers, selectedId]
  );
  const results = useMemo(() => filterUsers(allUsers, search), [allUsers, search]);

  const handleResetStats = (player: UserProfile) => {
    updateStats(player.uid, {
      yellowCards: -player.stats.yellowCards,
      redCards: -player.stats.redCards,
      foulsCommitted: -player.stats.foulsCommitted,
      goalsScored: -player.stats.goalsScored,
      assists: -player.stats.assists,
      goalsConceded: -player.stats.goalsConceded,
      cleanSheets: -player.stats.cleanSheets
    });
  };

  return (
    <Screen>
      <SectionHeader eyebrow="Ranking B12" title="Ranking Jogadores" />
      <Search value={search} onChange={setSearch} placeholder="Pesquisar jogador" />

      {selected ? (
        <PlayerDetails
          player={selected}
          isAdmin={user?.isAdmin ?? false}
          onUpdateStats={updateStats}
          onToggleBestGoalkeeper={setBestGoalkeeperOfMonth}
          onResetStats={handleResetStats}
          onClose={() => setSelectedId(null)}
        />
      ) : null}

      {results.map((player) => (
        <Pressable key={player.uid} style={styles.row} onPress={() => setSelectedId(player.uid)}>
          <SymbolAvatar position={player.positions.primary} size={52} />
          <View style={styles.info}>
            <View style={styles.nameRow}>
              <Text style={[styles.name, player.isAdmin && styles.adminName]}>{player.name}</Text>
              {player.isVerified ? <VerifiedBadge /> : null}
            </View>
            <Text style={styles.meta}>{player.positions.primary} • Nota {formatScore(player.rating10)}</Text>
          </View>
          <Text style={styles.more}>Ver mais</Text>
        </Pressable>
      ))}
    </Screen>
  );
}

function PlayerDetails({ player, isAdmin, onUpdateStats, onToggleBestGoalkeeper, onResetStats, onClose }: { player: UserProfile; isAdmin: boolean; onUpdateStats: (uid: string, stats: Partial<UserProfile['stats']>) => void; onToggleBestGoalkeeper: (uid: string, isBest: boolean) => void; onResetStats: (player: UserProfile) => void; onClose: () => void }) {
  const isGoalkeeper = player.positions.primary === "Goleiro";
  const isBestGoalkeeper = Boolean(player.bestGoalkeeperOfMonth);

  return (
    <View style={styles.details}>
      <View style={styles.detailsHeader}>
        <Text style={[styles.detailsTitle, player.isAdmin && styles.adminName]}>{player.name}</Text>
        <Text onPress={onClose} style={styles.close}>Fechar</Text>
      </View>
      {isGoalkeeper ? (
        <>
          <EditableMetric
            label="Goleiro menos vazado"
            value={player.stats.goalsConceded}
            unit="gols sofridos"
            isEditable={isAdmin}
            onChange={(value) => onUpdateStats(player.uid, { goalsConceded: value })}
          />
          <EditableMetric
            label="Melhor goleiro do mês"
            value={player.stats.cleanSheets}
            unit="jogos sem sofrer gol"
            isEditable={isAdmin}
            onChange={(value) => onUpdateStats(player.uid, { cleanSheets: value })}
          />
          {isAdmin ? (
            <Pressable
              onPress={() => onToggleBestGoalkeeper(player.uid, !isBestGoalkeeper)}
              style={styles.bestMonthButton}
            >
              <Text style={styles.bestMonthButtonText}>
                {isBestGoalkeeper ? "Tirar goleiro do melhor do mês" : "Colocar goleiro como melhor do mês"}
              </Text>
            </Pressable>
          ) : null}
        </>
      ) : (
        <>
          <EditableMetric
            label="Cartões amarelos"
            value={player.stats.yellowCards}
            unit=""
            isEditable={isAdmin}
            onChange={(value) => onUpdateStats(player.uid, { yellowCards: value })}
          />
          <EditableMetric
            label="Cartões vermelhos"
            value={player.stats.redCards}
            unit=""
            isEditable={isAdmin}
            onChange={(value) => onUpdateStats(player.uid, { redCards: value })}
          />
          <EditableMetric
            label="Faltas cometidas"
            value={player.stats.foulsCommitted}
            unit=""
            isEditable={isAdmin}
            onChange={(value) => onUpdateStats(player.uid, { foulsCommitted: value })}
          />
          <EditableMetric
            label="Gols marcados"
            value={player.stats.goalsScored}
            unit=""
            isEditable={isAdmin}
            onChange={(value) => onUpdateStats(player.uid, { goalsScored: value })}
          />
          <EditableMetric
            label="Assistências"
            value={player.stats.assists}
            unit=""
            isEditable={isAdmin}
            onChange={(value) => onUpdateStats(player.uid, { assists: value })}
          />
        </>
      )}
      {isAdmin ? (
        <Pressable
          onPress={() => onResetStats(player)}
          style={styles.resetButton}
        >
          <Text style={styles.resetButtonText}>Resetar números</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

function EditableMetric({ label, value, unit, isEditable, onChange }: { label: string; value: number; unit: string; isEditable: boolean; onChange: (value: number) => void }) {
  const [editing, setEditing] = useState(false);
  const [tempValue, setTempValue] = useState(String(value));

  const handleSave = () => {
    const parsed = parseInt(tempValue, 10);
    if (!isNaN(parsed) && parsed > 0) {
      onChange(parsed);
    }
    setEditing(false);
  };

  const handleCancel = () => {
    setTempValue(String(value));
    setEditing(false);
  };

  if (editing && isEditable) {
    return (
      <View style={styles.metric}>
        <Text style={styles.metricLabel}>{label}</Text>
        <View style={styles.editContainer}>
          <TextInput
            value={tempValue}
            onChangeText={setTempValue}
            keyboardType="numeric"
            style={styles.editInput}
            autoFocus
          />
          <Text style={styles.unit}>{unit}</Text>
          <Pressable onPress={handleSave} style={styles.saveButton}>
            <Text style={styles.saveText}>Adicionar</Text>
          </Pressable>
          <Pressable onPress={handleCancel} style={styles.cancelButton}>
            <Text style={styles.cancelText}>Cancelar</Text>
          </Pressable>
        </View>
        <Text style={styles.metricHint}>Digite um valor para somar ao total atual.</Text>
      </View>
    );
  }

  return (
    <Pressable style={styles.metric} onPress={isEditable ? () => setEditing(true) : undefined}>
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={[styles.metricValue, isEditable && styles.editableValue]}>{value} {unit}</Text>
    </Pressable>
  );
}

function Search({ value, onChange, placeholder }: { value: string; onChange: (value: string) => void; placeholder: string }) {
  return (
    <TextInput
      value={value}
      onChangeText={onChange}
      placeholder={placeholder}
      placeholderTextColor={theme.colors.muted}
      style={styles.input}
    />
  );
}

function filterUsers(users: UserProfile[], search: string) {
  const term = search.trim().toLowerCase();
  if (!term) return users;
  return users.filter((user) => user.name.toLowerCase().includes(term));
}

function formatScore(value: number) {
  return value.toFixed(1).replace(".", ",");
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
    gap: theme.spacing.sm
  },
  detailsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: theme.spacing.md
  },
  detailsTitle: {
    color: theme.colors.text,
    fontWeight: "900",
    fontSize: 22
  },
  close: {
    color: theme.colors.neon,
    fontWeight: "900"
  },
  metric: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: theme.spacing.sm
  },
  metricLabel: {
    color: theme.colors.muted,
    fontWeight: "800"
  },
  metricValue: {
    color: theme.colors.text,
    fontWeight: "900"  },
  editableValue: {
    color: theme.colors.neon
  },
  editContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.sm
  },
  editInput: {
    minWidth: 60,
    borderWidth: 1,
    borderColor: theme.colors.neon,
    borderRadius: theme.radius.sm,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    color: theme.colors.text,
    backgroundColor: theme.colors.surface
  },
  unit: {
    color: theme.colors.muted,
    fontSize: 14
  },
  saveButton: {
    backgroundColor: theme.colors.neon,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.radius.sm
  },
  saveText: {
    color: theme.colors.black,
    fontWeight: "900",
    fontSize: 12
  },
  cancelButton: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.radius.sm
  },
  cancelText: {
    color: theme.colors.text,
    fontWeight: "900",
    fontSize: 12
  },
  metricHint: {
    color: theme.colors.muted,
    marginTop: theme.spacing.sm,
    fontSize: 12
  },
  bestMonthButton: {
    marginTop: theme.spacing.sm,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    borderColor: theme.colors.neon,
    alignItems: "center",
    backgroundColor: theme.colors.surface
  },
  bestMonthButtonText: {
    color: theme.colors.neon,
    fontWeight: "900"
  },
  resetButton: {
    marginTop: theme.spacing.sm,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    borderColor: theme.colors.danger,
    alignItems: "center",
    backgroundColor: theme.colors.surface
  },
  resetButtonText: {
    color: theme.colors.danger,
    fontWeight: "900"
  }
});
