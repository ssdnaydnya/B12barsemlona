import { Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useEffect, useState } from "react";
import * as ImagePicker from "expo-image-picker";

import { AppButton } from "../components/AppButton";
import { Screen } from "../components/Screen";
import { SectionHeader } from "../components/SectionHeader";
import { Stars } from "../components/Stars";
import { SymbolAvatar, VerifiedBadge } from "../components/SymbolAvatar";
import { useAuth } from "../state/AuthContext";
import { theme } from "../theme";

export function ProfileScreen() {
  const { user, updateProfile, logout } = useAuth();
  const [nameDraft, setNameDraft] = useState(user?.name ?? "");
  const [bioDraft, setBioDraft] = useState(user?.bio ?? "");
  const [photoUri, setPhotoUri] = useState(user?.photo ?? "");

  if (!user) return null;
  const uid = user.uid;
  const isOwnerProfile = user.name.toLowerCase().includes("matheusinho");
  const shouldShowVerified = user.isVerified || isOwnerProfile;

  async function choosePhoto() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7
    });

    if (!result.canceled && result.assets?.[0]?.uri) {
      const uri = result.assets[0].uri;
      setPhotoUri(uri);
      updateProfile(uid, { photo: uri });
    }
  }

  function saveProfile() {
    updateProfile(uid, { name: nameDraft, bio: bioDraft });
  }

  return (
    <Screen>
      <SectionHeader eyebrow="Meu B12" title="Perfil" action="👑" />

      <View style={styles.profileCard}>
        <Pressable onPress={choosePhoto} style={styles.photoButton}>
          {photoUri ? (
            <Image source={{ uri: photoUri }} style={styles.profileImage} />
          ) : (
            <SymbolAvatar position={user.positions.primary} size={92} />
          )}
          <Text style={styles.photoHint}>Alterar foto</Text>
        </Pressable>
        <View style={styles.profileInfo}>
          <View style={styles.nameRow}>
            <Text style={[styles.name, user.isAdmin && styles.adminName]}>{user.name}</Text>
            {shouldShowVerified ? <VerifiedBadge /> : null}
          </View>
          {user.isAdmin ? <Text style={styles.adminTag}>Barsenlona Admin</Text> : null}
          {isOwnerProfile ? <Text style={styles.ownerLabel}>Dono do aplicativo</Text> : null}
          <Text style={styles.position}>{user.positions.primary} • {user.level}</Text>
          <Text style={styles.phone}>{user.phone}</Text>
          <Stars value={user.rating} />
        </View>
      </View>

      {user.fineValue > 0 ? (
        <View style={styles.fineAlert}>
          <Text style={styles.fineTitle}>Multa pendente</Text>
          <Text style={styles.fineText}>Você está com uma multa de {user.fineValue} reais.</Text>
        </View>
      ) : null}

      {!isOwnerProfile ? (
        <View style={styles.stats}>
          <Metric label="Nota média" value={user.rating.toFixed(1)} />
          <Metric label="Total de jogos" value={String(user.totalGames)} />
          <Metric label="Badges" value={String(user.badges.length)} />
        </View>
      ) : null}

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Editar perfil</Text>
        <TextInput
          value={nameDraft}
          onChangeText={setNameDraft}
          style={styles.nameInput}
          placeholder="Nome"
          placeholderTextColor={theme.colors.muted}
        />
        <TextInput
          value={bioDraft}
          onChangeText={setBioDraft}
          multiline
          style={styles.bioInput}
          placeholder="Escreva sua bio..."
          placeholderTextColor={theme.colors.muted}
        />
        <AppButton title="Salvar perfil" icon="save" onPress={saveProfile} />
        <Text style={styles.body}>Toque na foto para escolher da galeria.</Text>
      </View>

      {!isOwnerProfile ? (
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>Badges e conquistas</Text>
          <View style={styles.badges}>
            {user.badges.map((badge) => (
              <Text key={badge} style={styles.badge}>{badge}</Text>
            ))}
          </View>
        </View>
      ) : (
        <View style={styles.ownerPanel}>
          <Text style={styles.ownerDescription}>Este perfil pertence ao dono do aplicativo.</Text>
        </View>
      )}

      <AppButton title="Sair" icon="log-out" variant="ghost" onPress={logout} />
    </Screen>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.metric}>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md
  },
  profileInfo: {
    flex: 1,
    gap: 6
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap"
  },
  name: {
    color: theme.colors.text,
    fontWeight: "900",
    fontSize: 25
  },
  adminName: {
    color: theme.colors.admin,
    textShadowColor: "rgba(0, 0, 0, 0.35)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2
  },
  position: {
    color: theme.colors.muted,
    fontWeight: "700"
  },
  photoButton: {
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing.xs
  },
  profileImage: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: theme.colors.surfaceElevated
  },
  photoHint: {
    color: theme.colors.muted,
    fontSize: 12,
    marginTop: theme.spacing.xs
  },
  bioInput: {
    minHeight: 96,
    padding: theme.spacing.md,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surface,
    color: theme.colors.text,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginTop: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
    textAlignVertical: "top"
  },
  adminTag: {
    marginTop: 4,
    color: theme.colors.admin,
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase"
  },
  nameInput: {
    minHeight: 48,
    padding: theme.spacing.md,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surface,
    color: theme.colors.text,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.sm
  },
  ownerLabel: {
    marginTop: 4,
    color: theme.colors.neon,
    fontSize: 13,
    fontWeight: "700"
  },
  ownerPanel: {
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginTop: theme.spacing.md
  },
  ownerDescription: {
    color: theme.colors.text,
    fontWeight: "700"
  },
  phone: {
    color: theme.colors.neon,
    fontWeight: "800"
  },
  fineAlert: {
    backgroundColor: "rgba(255,77,103,0.13)",
    borderColor: theme.colors.danger,
    borderWidth: 1,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md
  },
  fineTitle: {
    color: theme.colors.danger,
    fontWeight: "900",
    fontSize: 18
  },
  fineText: {
    color: theme.colors.text,
    marginTop: 4,
    fontWeight: "800"
  },
  stats: {
    flexDirection: "row",
    gap: theme.spacing.sm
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
    color: theme.colors.neon,
    fontWeight: "900",
    fontSize: 24
  },
  metricLabel: {
    color: theme.colors.muted,
    marginTop: 2,
    fontWeight: "700"
  },
  panel: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md,
    gap: theme.spacing.sm
  },
  panelTitle: {
    color: theme.colors.text,
    fontWeight: "900",
    fontSize: 20
  },
  body: {
    color: theme.colors.muted,
    lineHeight: 22
  },
  badges: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8
  },
  badge: {
    color: theme.colors.black,
    backgroundColor: theme.colors.neon,
    borderRadius: theme.radius.sm,
    overflow: "hidden",
    paddingHorizontal: 10,
    paddingVertical: 7,
    fontWeight: "900"
  }
});
