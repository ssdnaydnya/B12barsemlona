import { Alert, StyleSheet, Text, View } from "react-native";

import { AppButton } from "../components/AppButton";
import { Screen } from "../components/Screen";
import { SectionHeader } from "../components/SectionHeader";
import { usePeladas } from "../state/PeladaContext";
import { theme } from "../theme";
import { formatDateTime } from "../utils/format";

export function InvitationsScreen() {
  const { invitations, peladas, players, respondInvitation } = usePeladas();

  return (
    <Screen>
      <SectionHeader eyebrow="Me chamaram" title="Meus Convites" action={`${invitations.length} convites`} />
      {invitations.map((invite) => {
        const pelada = peladas.find((item) => item.id === invite.peladaId);
        const sender = players.find((player) => player.uid === invite.senderUid);

        return (
          <View key={invite.id} style={styles.card}>
            <View style={styles.header}>
              <Text style={styles.title}>{pelada?.title ?? "Pelada especial"}</Text>
              <Text style={[styles.status, invite.status !== "pending" && styles.statusDone]}>{statusLabel(invite.status)}</Text>
            </View>
            <Text style={styles.meta}>Quem convidou: {sender?.name ?? "Organizador"}</Text>
            <Text style={styles.meta}>Data: {pelada ? formatDateTime(pelada.dateTime) : "A confirmar"}</Text>
            <Text style={styles.meta}>Local: {pelada?.address ?? "Floripa"}</Text>
            <Text style={styles.meta}>Nível da pelada: {pelada?.skillLevel ?? "Intermediário"}</Text>
            {invite.status === "pending" ? (
              <View style={styles.actions}>
                <AppButton
                  title="Aceitar"
                  icon="checkmark"
                  onPress={() => {
                    respondInvitation(invite.id, "accepted");
                    Alert.alert("Presença confirmada", "Boa! Você entrou na pelada.");
                  }}
                  style={styles.action}
                />
                <AppButton
                  title="Recusar"
                  icon="close"
                  variant="danger"
                  onPress={() => respondInvitation(invite.id, "declined")}
                  style={styles.action}
                />
              </View>
            ) : null}
          </View>
        );
      })}
    </Screen>
  );
}

function statusLabel(status: string) {
  if (status === "accepted") return "Aceito";
  if (status === "declined") return "Recusado";
  return "Pendente";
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
    justifyContent: "space-between",
    gap: theme.spacing.md
  },
  title: {
    flex: 1,
    color: theme.colors.text,
    fontSize: 20,
    fontWeight: "900"
  },
  status: {
    color: theme.colors.black,
    backgroundColor: theme.colors.neon,
    borderRadius: theme.radius.sm,
    overflow: "hidden",
    paddingHorizontal: 10,
    paddingVertical: 5,
    fontWeight: "900"
  },
  statusDone: {
    backgroundColor: theme.colors.surfaceElevated,
    color: theme.colors.muted
  },
  meta: {
    color: theme.colors.muted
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
