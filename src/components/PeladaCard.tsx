import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

import { theme } from "../theme";
import { Pelada } from "../types";
import { formatDateTime, remainingPositions } from "../utils/format";
import { AppButton } from "./AppButton";
import { Stars } from "./Stars";

type PeladaCardProps = {
  pelada: Pelada;
  onJoin: () => void;
  onDetails: () => void;
};

export function PeladaCard({ pelada, onJoin, onDetails }: PeladaCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.ball}>
          <Text style={styles.ballText}>⚽</Text>
        </View>
        <View style={styles.headerText}>
          <Text style={styles.title}>{pelada.title}</Text>
          <Text style={styles.address}>{pelada.address}</Text>
        </View>
        <View style={styles.distance}>
          <Text style={styles.distanceText}>{pelada.distanceKm} km</Text>
        </View>
      </View>

      <View style={styles.metaRow}>
        <Ionicons name="time" size={17} color={theme.colors.neon} />
        <Text style={styles.meta}>{formatDateTime(pelada.dateTime)}</Text>
      </View>
      <View style={styles.metaRow}>
        <Ionicons name="people" size={17} color={theme.colors.neon} />
        <Text style={styles.meta}>{remainingPositions(pelada.positionsNeeded, pelada.confirmedByPosition)}</Text>
      </View>
      <View style={styles.split}>
        <Text style={styles.level}>{pelada.skillLevel}</Text>
        <Stars value={pelada.averageConfirmedRating} />
      </View>

      <View style={styles.actions}>
        <AppButton title="Quero Jogar" icon="flash" onPress={onJoin} style={styles.action} />
        <AppButton title="Ver Detalhes" icon="eye" variant="secondary" onPress={onDetails} style={styles.action} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md,
    gap: theme.spacing.sm
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.sm
  },
  ball: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.pitch
  },
  ballText: {
    fontSize: 24
  },
  headerText: {
    flex: 1
  },
  title: {
    color: theme.colors.text,
    fontWeight: "900",
    fontSize: 19
  },
  address: {
    color: theme.colors.muted,
    marginTop: 2
  },
  distance: {
    backgroundColor: theme.colors.surfaceElevated,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: theme.radius.sm
  },
  distanceText: {
    color: theme.colors.neon,
    fontWeight: "900"
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8
  },
  meta: {
    color: theme.colors.text,
    flex: 1
  },
  split: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  level: {
    color: theme.colors.black,
    backgroundColor: theme.colors.neon,
    overflow: "hidden",
    borderRadius: theme.radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 5,
    fontWeight: "900"
  },
  actions: {
    flexDirection: "row",
    gap: theme.spacing.sm,
    marginTop: theme.spacing.xs
  },
  action: {
    flex: 1
  }
});
