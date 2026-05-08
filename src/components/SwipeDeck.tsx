import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Dimensions, ImageBackground, StyleSheet, Text, View } from "react-native";
import { PanGestureHandler, PanGestureHandlerGestureEvent } from "react-native-gesture-handler";
import Animated, {
  runOnJS,
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming
} from "react-native-reanimated";

import { theme } from "../theme";
import { Pelada } from "../types";
import { formatDateTime, remainingPositions } from "../utils/format";
import { AppButton } from "./AppButton";

const { width } = Dimensions.get("window");
const threshold = width * 0.28;

type SwipeDeckProps = {
  items: Pelada[];
  onAccept: (pelada: Pelada) => void;
  onReject: (pelada: Pelada) => void;
};

export function SwipeDeck({ items, onAccept, onReject }: SwipeDeckProps) {
  const [index, setIndex] = useState(0);
  const active = items[index];
  const next = items[index + 1];

  function advance(direction: "right" | "left") {
    if (!active) return;
    if (direction === "right") onAccept(active);
    if (direction === "left") onReject(active);
    setIndex((current) => current + 1);
  }

  if (!active) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyIcon}>👑</Text>
        <Text style={styles.emptyTitle}>Você viu todas as peladas próximas</Text>
        <Text style={styles.emptyText}>Volte mais tarde ou crie a sua no botão central.</Text>
      </View>
    );
  }

  return (
    <View style={styles.deck}>
      {next ? <StackCard pelada={next} scale={0.94} /> : null}
      <SwipeCard pelada={active} onSwipe={advance} />
      <View style={styles.quickActions}>
        <AppButton title="Ignorar" icon="close" variant="danger" onPress={() => advance("left")} style={styles.quickButton} />
        <AppButton title="Quero Jogar" icon="flame" onPress={() => advance("right")} style={styles.quickButton} />
      </View>
    </View>
  );
}

function SwipeCard({ pelada, onSwipe }: { pelada: Pelada; onSwipe: (direction: "right" | "left") => void }) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const gesture = useAnimatedGestureHandler<PanGestureHandlerGestureEvent>({
    onActive: (event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
    },
    onEnd: () => {
      if (translateX.value > threshold) {
        translateX.value = withTiming(width, {}, () => runOnJS(onSwipe)("right"));
        return;
      }
      if (translateX.value < -threshold) {
        translateX.value = withTiming(-width, {}, () => runOnJS(onSwipe)("left"));
        return;
      }
      translateX.value = withSpring(0);
      translateY.value = withSpring(0);
    }
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { rotate: `${translateX.value / 18}deg` }
    ]
  }));

  return (
    <PanGestureHandler onGestureEvent={gesture}>
      <Animated.View style={[styles.card, animatedStyle]}>
        <ImageBackground
          source={{ uri: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1000" }}
          imageStyle={styles.image}
          style={styles.imageWrap}
        >
          <View style={styles.overlay} />
          <View style={styles.cardContent}>
            <View style={styles.badge}>
              <Ionicons name="location" size={16} color={theme.colors.black} />
              <Text style={styles.badgeText}>{pelada.distanceKm} km de você</Text>
            </View>
            <View>
              <Text style={styles.cardTitle}>{pelada.title}</Text>
              <Text style={styles.cardAddress}>{pelada.address}</Text>
            </View>
            <View style={styles.infoGrid}>
              <Info icon="calendar" label={formatDateTime(pelada.dateTime)} />
              <Info icon="stats-chart" label={pelada.skillLevel} />
              <Info icon="people" label={remainingPositions(pelada.positionsNeeded, pelada.confirmedByPosition)} />
              <Info icon="star" label={`${pelada.averageConfirmedRating.toFixed(1)} média`} />
            </View>
            <Text style={styles.description}>{pelada.description}</Text>
          </View>
        </ImageBackground>
      </Animated.View>
    </PanGestureHandler>
  );
}

function StackCard({ pelada, scale }: { pelada: Pelada; scale: number }) {
  return (
    <View style={[styles.card, styles.stacked, { transform: [{ scale }] }]}>
      <Text style={styles.stackTitle}>{pelada.title}</Text>
    </View>
  );
}

function Info({ icon, label }: { icon: keyof typeof Ionicons.glyphMap; label: string }) {
  return (
    <View style={styles.info}>
      <Ionicons name={icon} size={17} color={theme.colors.neon} />
      <Text style={styles.infoText} numberOfLines={2}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  deck: {
    height: 620,
    justifyContent: "center"
  },
  card: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 12,
    height: 510,
    borderRadius: theme.radius.lg,
    overflow: "hidden",
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border
  },
  stacked: {
    top: 30,
    backgroundColor: theme.colors.surfaceElevated,
    alignItems: "center",
    justifyContent: "center"
  },
  stackTitle: {
    color: theme.colors.muted,
    fontWeight: "900",
    fontSize: 20
  },
  imageWrap: {
    flex: 1
  },
  image: {
    borderRadius: theme.radius.lg
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.42)"
  },
  cardContent: {
    flex: 1,
    justifyContent: "flex-end",
    padding: theme.spacing.lg,
    gap: theme.spacing.md
  },
  badge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: theme.colors.neon,
    borderRadius: theme.radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 7
  },
  badgeText: {
    color: theme.colors.black,
    fontWeight: "900"
  },
  cardTitle: {
    color: theme.colors.text,
    fontWeight: "900",
    fontSize: 34
  },
  cardAddress: {
    color: theme.colors.text,
    fontSize: 16,
    marginTop: 3
  },
  infoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10
  },
  info: {
    width: "47%",
    minHeight: 54,
    borderRadius: theme.radius.sm,
    backgroundColor: "rgba(5,8,6,0.78)",
    borderWidth: 1,
    borderColor: "rgba(56,255,122,0.28)",
    padding: 10,
    gap: 6
  },
  infoText: {
    color: theme.colors.text,
    fontWeight: "800",
    fontSize: 13
  },
  description: {
    color: theme.colors.text,
    lineHeight: 21
  },
  quickActions: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    gap: theme.spacing.sm
  },
  quickButton: {
    flex: 1
  },
  empty: {
    minHeight: 430,
    alignItems: "center",
    justifyContent: "center",
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border
  },
  emptyIcon: {
    fontSize: 54
  },
  emptyTitle: {
    color: theme.colors.text,
    fontSize: 22,
    fontWeight: "900",
    textAlign: "center",
    marginTop: theme.spacing.md
  },
  emptyText: {
    color: theme.colors.muted,
    textAlign: "center",
    marginTop: theme.spacing.sm
  }
});
