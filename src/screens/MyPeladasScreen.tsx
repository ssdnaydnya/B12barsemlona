import { Linking, StyleSheet, Text, View } from "react-native";

import { AppButton } from "../components/AppButton";
import { PeladaCard } from "../components/PeladaCard";
import { Screen } from "../components/Screen";
import { SectionHeader } from "../components/SectionHeader";
import { useAuth } from "../state/AuthContext";
import { usePeladas } from "../state/PeladaContext";
import { theme } from "../theme";

export function MyPeladasScreen() {
  const { user } = useAuth();
  const { peladas, joinPelada } = usePeladas();
  const created = peladas.filter((pelada) => pelada.creatorUid === user?.uid);
  const confirmed = peladas.filter((pelada) => pelada.creatorUid !== user?.uid).slice(0, 2);

  return (
    <Screen>
      <SectionHeader eyebrow="Agenda do craque" title="Minhas Peladas" />
      <Summary created={created.length} confirmed={confirmed.length} history={user?.totalGames ?? 0} />

      <SectionHeader title="Peladas criadas" />
      {created.length ? created.map((pelada) => (
        <PeladaCard key={pelada.id} pelada={pelada} onJoin={() => joinPelada(pelada.id)} onDetails={() => undefined} />
      )) : <Empty text="Você ainda não criou peladas." />}

      <SectionHeader title="Peladas confirmadas" />
      {confirmed.map((pelada) => (
        <View key={pelada.id} style={styles.confirmed}>
          <PeladaCard pelada={pelada} onJoin={() => joinPelada(pelada.id)} onDetails={() => undefined} />
          {pelada.whatsappUrl ? (
            <AppButton title="Abrir grupo no WhatsApp" icon="logo-whatsapp" variant="secondary" onPress={() => Linking.openURL(pelada.whatsappUrl!)} />
          ) : (
            <AppButton title="Abrir chat da pelada" icon="chatbubbles" variant="secondary" onPress={() => undefined} />
          )}
        </View>
      ))}

      <SectionHeader title="Histórico de jogos" />
      <Empty text="Últimos jogos aparecem aqui depois que o criador encerra a pelada." />
    </Screen>
  );
}

function Summary({ created, confirmed, history }: { created: number; confirmed: number; history: number }) {
  return (
    <View style={styles.summary}>
      <Metric label="Criadas" value={created} />
      <Metric label="Confirmadas" value={confirmed} />
      <Metric label="Histórico" value={history} />
    </View>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <View style={styles.metric}>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

function Empty({ text }: { text: string }) {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  summary: {
    flexDirection: "row",
    gap: theme.spacing.sm
  },
  metric: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md
  },
  metricValue: {
    color: theme.colors.neon,
    fontWeight: "900",
    fontSize: 26
  },
  metricLabel: {
    color: theme.colors.muted,
    fontWeight: "700"
  },
  confirmed: {
    gap: theme.spacing.sm
  },
  empty: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md
  },
  emptyText: {
    color: theme.colors.muted
  }
});
