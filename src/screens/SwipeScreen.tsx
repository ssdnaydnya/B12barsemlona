import { useNavigation } from "@react-navigation/core";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { StyleSheet, Text, View } from "react-native";

import { AppButton } from "../components/AppButton";
import { Screen } from "../components/Screen";
import { SectionHeader } from "../components/SectionHeader";
import { SwipeDeck } from "../components/SwipeDeck";
import { RootStackParamList } from "../navigation/AppNavigator";
import { usePeladas } from "../state/PeladaContext";
import { theme } from "../theme";

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function SwipeScreen() {
  const navigation = useNavigation<Nav>();
  const { peladas, joinPelada, ignorePelada } = usePeladas();

  return (
    <Screen>
      <View style={styles.top}>
        <SectionHeader eyebrow="Swipe boleiro" title="Quero Jogar" />
        <AppButton title="Voltar" icon="arrow-back" variant="secondary" onPress={() => navigation.goBack()} style={styles.back} />
      </View>
      <Text style={styles.copy}>Arraste para a direita para confirmar presença ou para a esquerda para ignorar.</Text>
      <SwipeDeck
        items={peladas}
        onAccept={(pelada) => joinPelada(pelada.id)}
        onReject={(pelada) => ignorePelada(pelada.id)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: {
    gap: theme.spacing.md
  },
  back: {
    alignSelf: "flex-start"
  },
  copy: {
    color: theme.colors.muted,
    lineHeight: 21
  }
});
