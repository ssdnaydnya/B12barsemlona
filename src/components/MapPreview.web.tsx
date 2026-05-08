import { Pressable, StyleSheet, Text, View } from "react-native";

import { theme } from "../theme";
import { GeoPointLike } from "../types";

type MapPreviewProps = {
  location: GeoPointLike;
  markers?: Array<{
    id: string;
    title: string;
    address: string;
    location: GeoPointLike;
  }>;
  onLocationChange?: (location: GeoPointLike) => void;
};

const center = { latitude: -27.5949, longitude: -48.5482 };

export function MapPreview({ location, markers = [], onLocationChange }: MapPreviewProps) {
  const visibleMarkers = markers.length ? markers : [{ id: "selected", title: "B12 Barsenlona", address: "Floripa", location }];

  return (
    <Pressable
      style={styles.map}
      onPress={() =>
        onLocationChange?.({
          latitude: location.latitude + 0.004,
          longitude: location.longitude + 0.004
        })
      }
    >
      <View style={styles.pitchLine} />
      <View style={[styles.pitchLine, styles.pitchLineTwo]} />
      <View style={styles.centerCircle} />
      {visibleMarkers.map((marker) => {
        const point = toPoint(marker.location);
        return (
          <View key={marker.id} style={[styles.pin, { left: `${point.x}%`, top: `${point.y}%` }]}>
            <Text style={styles.pinIcon}>⚽</Text>
            <View style={styles.pinLabel}>
              <Text style={styles.pinTitle} numberOfLines={1}>
                {marker.title}
              </Text>
              <Text style={styles.pinAddress} numberOfLines={1}>
                {marker.address}
              </Text>
            </View>
          </View>
        );
      })}
    </Pressable>
  );
}

function toPoint(location: GeoPointLike) {
  const x = clamp(50 + (location.longitude - center.longitude) * 360, 12, 78);
  const y = clamp(50 + (location.latitude - center.latitude) * -360, 12, 78);
  return { x, y };
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
    backgroundColor: "#0a2d19",
    overflow: "hidden"
  },
  pitchLine: {
    position: "absolute",
    left: "8%",
    right: "8%",
    top: "16%",
    bottom: "16%",
    borderWidth: 2,
    borderColor: "rgba(244,255,247,0.18)",
    borderRadius: theme.radius.sm
  },
  pitchLineTwo: {
    left: "24%",
    right: "24%",
    top: "30%",
    bottom: "30%"
  },
  centerCircle: {
    position: "absolute",
    width: 82,
    height: 82,
    borderRadius: 41,
    borderWidth: 2,
    borderColor: "rgba(244,255,247,0.18)",
    left: "50%",
    top: "50%",
    marginLeft: -41,
    marginTop: -41
  },
  pin: {
    position: "absolute",
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    maxWidth: 190
  },
  pinIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: theme.colors.neon,
    textAlign: "center",
    lineHeight: 34,
    overflow: "hidden"
  },
  pinLabel: {
    backgroundColor: "rgba(5,8,6,0.82)",
    borderRadius: theme.radius.sm,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "rgba(56,255,122,0.3)"
  },
  pinTitle: {
    color: theme.colors.text,
    fontWeight: "900"
  },
  pinAddress: {
    color: theme.colors.muted,
    fontSize: 12
  }
});
