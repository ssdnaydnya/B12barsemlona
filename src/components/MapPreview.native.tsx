import MapView, { Marker } from "react-native-maps";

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

export function MapPreview({ location, markers = [], onLocationChange }: MapPreviewProps) {
  return (
    <MapView
      style={{ flex: 1 }}
      customMapStyle={darkMapStyle}
      initialRegion={{
        latitude: location.latitude,
        longitude: location.longitude,
        latitudeDelta: markers.length ? 0.18 : 0.04,
        longitudeDelta: markers.length ? 0.18 : 0.04
      }}
      onPress={onLocationChange ? (event) => onLocationChange(event.nativeEvent.coordinate) : undefined}
    >
      {markers.length ? (
        markers.map((marker) => (
          <Marker key={marker.id} coordinate={marker.location} title={marker.title} description={marker.address} />
        ))
      ) : (
        <Marker
          coordinate={location}
          draggable={Boolean(onLocationChange)}
          onDragEnd={onLocationChange ? (event) => onLocationChange(event.nativeEvent.coordinate) : undefined}
        />
      )}
    </MapView>
  );
}

const darkMapStyle = [
  { elementType: "geometry", stylers: [{ color: "#0b1510" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#9db4a5" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#050806" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#183323" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#06151d" }] },
  { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#0f7d3c" }] }
];
