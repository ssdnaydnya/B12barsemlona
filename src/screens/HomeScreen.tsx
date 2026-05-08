import { useEffect, useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { Screen } from "../components/Screen";
import { SectionHeader } from "../components/SectionHeader";
import { SymbolAvatar, VerifiedBadge } from "../components/SymbolAvatar";
import { useAuth } from "../state/AuthContext";
import { theme } from "../theme";
import { UserProfile } from "../types";

export function HomeScreen() {
  const { allUsers, user, updateRating, addPlayerVote, resetPlayerVotes, setMostVotedPlayer } = useAuth();
  const [search, setSearch] = useState("");
  const bestGoalkeeper = useMemo(
    () => allUsers.find((player) => player.positions.primary === "Goleiro" && player.bestGoalkeeperOfMonth),
    [allUsers]
  );
  const mostVotedPlayer = useMemo(
    () => allUsers.find((player) => player.mostVotedPlayer),
    [allUsers]
  );
  const results = useMemo(() => filterUsers(allUsers, search), [allUsers, search]);

  return (
    <Screen>
      <SectionHeader eyebrow="B12 Barsenlona" title="Avaliação de Jogadores" action="0 a 10" />

      {bestGoalkeeper ? (
        <View style={styles.highlight}>
          <Text style={styles.highlightLabel}>Melhor do mês</Text>
          <View style={styles.nameRow}>
            <Text style={[styles.highlightName, bestGoalkeeper.isAdmin && styles.adminName]}>{bestGoalkeeper.name}</Text>
            {bestGoalkeeper.isVerified ? <VerifiedBadge /> : null}
          </View>
          <Text style={styles.highlightText}>
            {bestGoalkeeper.stats.cleanSheets} jogos sem sofrer gol • nota {formatScore(bestGoalkeeper.rating10)}
          </Text>
          {user?.isAdmin ? (
            <Text style={styles.adminHint}>Tirar goleiro do melhor do mês em Ranking.</Text>
          ) : null}
        </View>
      ) : null}

      {mostVotedPlayer ? (
        <View style={[styles.highlight, styles.goldHighlight]}>
          <Text style={styles.highlightLabel}>Jogador mais votado</Text>
          <View style={styles.nameRow}>
            <Text style={[styles.highlightName, mostVotedPlayer.isAdmin && styles.adminName]}>{mostVotedPlayer.name}</Text>
            {mostVotedPlayer.isVerified ? <VerifiedBadge /> : null}
          </View>
          <Text style={styles.highlightText}>
            {mostVotedPlayer.fanRatingCount > 0 ? `${formatScore(mostVotedPlayer.fanRatingScore / mostVotedPlayer.fanRatingCount)} em ${mostVotedPlayer.fanRatingCount} votos` : "Sem votos"}
          </Text>
          {user?.isAdmin ? (
            <Pressable onPress={() => setMostVotedPlayer(null)} style={styles.removeTopVotedButton}>
              <Text style={styles.removeTopVotedText}>Retirar jogador mais votado</Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}

      <View style={styles.searchBox}>
        <Text style={styles.label}>Pesquisar jogador</Text>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Ex: João Silva"
          placeholderTextColor={theme.colors.muted}
          style={styles.input}
        />
      </View>

      <View style={styles.list}>
        {results.map((player) => (
          <RatingCard
            key={player.uid}
            player={player}
            isAdmin={Boolean(user?.isAdmin)}
            onUpdateRating={updateRating}
            onAddVote={addPlayerVote}
            onResetVotes={resetPlayerVotes}
            onSetMostVoted={setMostVotedPlayer}
          />
        ))}
      </View>
    </Screen>
  );
}

function RatingCard({ player, isAdmin, onUpdateRating, onAddVote, onResetVotes, onSetMostVoted }: { player: UserProfile; isAdmin: boolean; onUpdateRating: (uid: string, rating10: number) => void; onAddVote: (uid: string, vote: number) => void; onResetVotes: (uid: string) => void; onSetMostVoted: (uid: string | null) => void }) {
  const [editing, setEditing] = useState(false);
  const [tempScore, setTempScore] = useState(String(player.rating10).replace(".", ","));
  const [isVoting, setIsVoting] = useState(false);
  const [tempVote, setTempVote] = useState("0,0");

  useEffect(() => {
    setTempScore(String(player.rating10).replace(".", ","));
  }, [player.rating10]);

  function handleSave() {
    const parsed = Number(tempScore.replace(",", "."));
    if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 10) {
      onUpdateRating(player.uid, parsed);
    }
    setEditing(false);
  }

  function handleVoteSave() {
    const parsed = Number(tempVote.replace(",", "."));
    const rounded = Math.round(parsed * 2) / 2;
    if (!Number.isNaN(rounded) && rounded >= 0 && rounded <= 5) {
      onAddVote(player.uid, rounded);
    }
    setIsVoting(false);
    setTempVote("0,0");
  }

  const fanAverage = player.fanRatingCount > 0 ? player.fanRatingScore / player.fanRatingCount : 0;

  return (
    <View style={styles.card}>
      <SymbolAvatar position={player.positions.primary} size={50} />
      <View style={styles.cardInfo}>
        <View style={styles.nameRow}>
          <Text style={[styles.name, player.isAdmin && styles.adminName]}>{player.name}</Text>
          {player.isVerified ? <VerifiedBadge /> : null}
        </View>
        <Text style={styles.meta}>{player.positions.primary}</Text>
      </View>
      <View style={styles.scoreColumn}>
        <View style={styles.score}>
          <Text style={styles.scoreLabel}>Nota</Text>
          {editing ? (
            <View style={styles.editRatingRow}>
              <TextInput
                value={tempScore}
                onChangeText={setTempScore}
                placeholder="0,0"
                placeholderTextColor={theme.colors.muted}
                keyboardType="decimal-pad"
                style={styles.editRatingInput}
              />
              <Pressable onPress={handleSave} style={styles.saveButton}>
                <Text style={styles.saveText}>OK</Text>
              </Pressable>
            </View>
          ) : (
            <Pressable disabled={!isAdmin} onPress={() => isAdmin && setEditing(true)}>
              <Text style={[styles.scoreValue, isAdmin && styles.editableValue]}>{formatScore(player.rating10)}</Text>
            </Pressable>
          )}
        </View>
        <View style={styles.voteSection}>
          <Text style={styles.voteLabel}>Avaliação torcida</Text>
          <Text style={styles.voteValue}>
            {player.fanRatingCount > 0 ? `${formatScore(fanAverage)} (${player.fanRatingCount} votos)` : "Sem votos ainda"}
          </Text>
          {isVoting ? (
            <View style={styles.voteInputRow}>
              <TextInput
                value={tempVote}
                onChangeText={setTempVote}
                placeholder="0,0"
                placeholderTextColor={theme.colors.muted}
                keyboardType="decimal-pad"
                style={styles.voteInput}
              />
              <Pressable onPress={handleVoteSave} style={styles.voteButton}>
                <Text style={styles.voteButtonText}>Enviar</Text>
              </Pressable>
            </View>
          ) : (
            <Pressable onPress={() => setIsVoting(true)} style={styles.voteButton}>
              <Text style={styles.voteButtonText}>Avaliar jogador</Text>
            </Pressable>
          )}
          {isAdmin ? (
            <View style={styles.adminActionRow}>
              <Pressable onPress={() => onResetVotes(player.uid)} style={styles.adminActionButton}>
                <Text style={styles.adminActionText}>Resetar nota</Text>
              </Pressable>
              <Pressable onPress={() => onSetMostVoted(player.uid)} style={styles.adminActionButton}>
                <Text style={styles.adminActionText}>Jogador mais votado</Text>
              </Pressable>
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
}

function filterUsers(users: UserProfile[], search: string) {
  const term = search.trim().toLowerCase();
  if (!term) return users;
  return users.filter((user) => user.name.toLowerCase().includes(term));
}

function getBestGoalkeeper(users: UserProfile[]) {
  return users
    .filter((user) => user.positions.primary === "Goleiro")
    .sort((a, b) => b.stats.cleanSheets - a.stats.cleanSheets || b.rating10 - a.rating10)[0];
}

function formatScore(value: number) {
  return value.toFixed(1).replace(".", ",");
}

const styles = StyleSheet.create({
  highlight: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.neon,
    borderRadius: theme.radius.md,
    padding: theme.spacing.lg,
    gap: 6
  },
  highlightLabel: {
    color: theme.colors.neon,
    fontWeight: "900",
    textTransform: "uppercase"
  },
  highlightName: {
    color: theme.colors.text,
    fontSize: 28,
    fontWeight: "900"
  },
  highlightText: {
    color: theme.colors.muted,
    fontWeight: "700"
  },
  searchBox: {
    gap: 8
  },
  label: {
    color: theme.colors.text,
    fontWeight: "900"
  },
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
  list: {
    gap: theme.spacing.sm
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md
  },
  cardInfo: {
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
  meta: {
    color: theme.colors.muted,
    marginTop: 3
  },
  score: {
    alignItems: "flex-end"
  },
  scoreColumn: {
    flex: 1,
    alignItems: "flex-end",
    gap: theme.spacing.sm
  },
  adminName: {
    color: theme.colors.admin,
    textShadowColor: "rgba(0, 0, 0, 0.35)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2
  },
  voteSection: {
    alignItems: "flex-end",
    gap: theme.spacing.xs,
    marginTop: theme.spacing.sm,
    width: "100%"
  },
  voteLabel: {
    color: theme.colors.muted,
    fontWeight: "700"
  },
  voteValue: {
    color: theme.colors.text,
    fontWeight: "900"
  },
  voteInputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.sm,
    marginTop: theme.spacing.xs
  },
  voteInput: {
    minWidth: 64,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surface,
    color: theme.colors.text,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 6
  },
  voteButton: {
    backgroundColor: theme.colors.neon,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.sm
  },
  voteButtonText: {
    color: theme.colors.black,
    fontWeight: "900"
  },
  adminActionRow: {
    flexDirection: "row",
    gap: theme.spacing.sm,
    marginTop: theme.spacing.sm,
    justifyContent: "flex-end",
    flexWrap: "wrap"
  },
  adminActionButton: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.neon,
    borderRadius: theme.radius.sm,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs
  },
  adminActionText: {
    color: theme.colors.neon,
    fontWeight: "900"
  },
  removeTopVotedButton: {
    marginTop: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.neon,
    borderRadius: theme.radius.sm,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.sm
  },
  removeTopVotedText: {
    color: theme.colors.neon,
    fontWeight: "900"
  },
  goldHighlight: {
    borderColor: theme.colors.warning,
    backgroundColor: theme.colors.surfaceElevated
  },
  scoreLabel: {
    color: theme.colors.muted,
    fontSize: 12,
    fontWeight: "800"
  },
  scoreValue: {
    color: theme.colors.neon,
    fontWeight: "900",
    fontSize: 26
  },
  editableValue: {
    textDecorationLine: "underline"
  },
  adminHint: {
    color: theme.colors.neon,
    fontWeight: "700",
    marginTop: theme.spacing.sm
  },
  editRatingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.sm
  },
  editRatingInput: {
    minWidth: 60,
    borderWidth: 1,
    borderColor: theme.colors.neon,
    borderRadius: theme.radius.sm,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 6,
    color: theme.colors.text,
    backgroundColor: theme.colors.surface
  },
  saveButton: {
    backgroundColor: theme.colors.neon,
    borderRadius: theme.radius.sm,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 6
  },
  saveText: {
    color: theme.colors.black,
    fontWeight: "900"
  }
});
