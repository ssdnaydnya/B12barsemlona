import { useState } from "react";
import { Alert, StyleSheet, Switch, Text, View } from "react-native";

import { AppButton } from "../components/AppButton";
import { FormField } from "../components/FormField";
import { MapPreview } from "../components/MapPreview";
import { PlayerInviteCard } from "../components/PlayerInviteCard";
import { Screen } from "../components/Screen";
import { SectionHeader } from "../components/SectionHeader";
import { SegmentedControl } from "../components/SegmentedControl";
import { useAuth } from "../state/AuthContext";
import { usePeladas } from "../state/PeladaContext";
import { levels, positions, theme } from "../theme";
import { Pelada, Position, SkillLevel } from "../types";

export function CreatePeladaScreen() {
  const { user } = useAuth();
  const { createPelada, players, sendInvite } = usePeladas();
  const [title, setTitle] = useState("Pelada Nova em Floripa");
  const [address, setAddress] = useState("Escolha no mapa: Centro, Florianópolis");
  const [description, setDescription] = useState("Jogo organizado, colete incluso e resenha liberada.");
  const [level, setLevel] = useState<SkillLevel>("Intermediário");
  const [neededPosition, setNeededPosition] = useState<Position>("Meia");
  const [isPublic, setIsPublic] = useState(true);
  const [location, setLocation] = useState({ latitude: -27.5949, longitude: -48.5482 });

  function handleCreate() {
    if (!user) return;

    const pelada: Pelada = {
      id: `pelada-${Date.now()}`,
      creatorUid: user.uid,
      title,
      location,
      address,
      dateTime: new Date(Date.now() + 1000 * 60 * 60 * 24).toISOString(),
      positionsNeeded: { [neededPosition]: 4, Goleiro: 1 },
      confirmedByPosition: { [neededPosition]: 0, Goleiro: 0 },
      status: "open",
      description,
      skillLevel: level,
      isPublic,
      distanceKm: 0.8,
      averageConfirmedRating: user.rating,
      whatsappUrl: "https://wa.me/5548999999999"
    };

    createPelada(pelada);
    Alert.alert("Pelada criada", "Agora é só mandar convite para a rapaziada da região.");
  }

  return (
    <Screen>
      <SectionHeader eyebrow="Organizador raiz" title="Criar Pelada" action="⚽" />

      <View style={styles.form}>
        <FormField label="Nome da pelada" value={title} onChangeText={setTitle} />
        <FormField label="Endereço" value={address} onChangeText={setAddress} />
        <FormField label="Descrição da pelada" value={description} onChangeText={setDescription} multiline />

        <Text style={styles.label}>Localização via Google Maps</Text>
        <View style={styles.mapWrap}>
          <MapPreview location={location} onLocationChange={setLocation} />
        </View>

        <Text style={styles.label}>Nível exigido</Text>
        <SegmentedControl options={levels} value={level} onChange={setLevel} />

        <Text style={styles.label}>Posição com mais vagas</Text>
        <SegmentedControl options={positions} value={neededPosition} onChange={setNeededPosition} />

        <View style={styles.switchRow}>
          <View>
            <Text style={styles.label}>Pelada pública</Text>
            <Text style={styles.helper}>{isPublic ? "Todos podem encontrar" : "Somente por convite"}</Text>
          </View>
          <Switch value={isPublic} onValueChange={setIsPublic} thumbColor={theme.colors.neon} />
        </View>

        <AppButton title="Criar Pelada" icon="add-circle" onPress={handleCreate} />
      </View>

      <SectionHeader eyebrow="Raio 10-20km" title="Convidar Jogadores" />
      {players.map((player) => (
        <PlayerInviteCard
          key={player.uid}
          player={player}
          onInvite={() => {
            sendInvite("pelada-nova", player.uid);
            Alert.alert("Convite enviado", `${player.name} recebeu seu convite.`);
          }}
        />
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: theme.spacing.md,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md
  },
  label: {
    color: theme.colors.text,
    fontWeight: "900"
  },
  helper: {
    color: theme.colors.muted,
    marginTop: 4
  },
  mapWrap: {
    height: 220,
    borderRadius: theme.radius.sm,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: theme.colors.border
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.spacing.md
  }
});
