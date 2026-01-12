import React, { useRef, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

interface Props {
  center?: { lat: number; lng: number };
  onSelect: (lat: number, lng: number, address: string) => void;
}

export default function OSMMapPicker({ center, onSelect }: Props) {
  const webRef = useRef<WebView>(null);

  const html = `
<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link rel="stylesheet" href="https://unpkg.com/leaflet/dist/leaflet.css" />
<script src="https://unpkg.com/leaflet/dist/leaflet.js"></script>
<style>
  #map { height: 100vh; width: 100vw; }
</style>
</head>
<body>
<div id="map"></div>

<script>
  const map = L.map('map').setView([20.5937, 78.9629], 13);
  let marker;

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19
  }).addTo(map);

  window.setCenter = function(lat, lng) {
    map.setView([lat, lng], 15);
    if (marker) map.removeLayer(marker);
    marker = L.marker([lat, lng]).addTo(map);
  }

  map.on('click', async function(e) {
    if (marker) map.removeLayer(marker);
    marker = L.marker(e.latlng).addTo(map);

    const res = await fetch(
      'https://nominatim.openstreetmap.org/reverse?format=json&lat=' +
      e.latlng.lat + '&lon=' + e.latlng.lng
    );
    const data = await res.json();

    window.ReactNativeWebView.postMessage(JSON.stringify({
      lat: e.latlng.lat,
      lng: e.latlng.lng,
      address: data.display_name || ''
    }));
  });
</script>
</body>
</html>
`;

  useEffect(() => {
    if (center && webRef.current) {
      webRef.current.injectJavaScript(
        `window.setCenter(${center.lat}, ${center.lng}); true;`
      );
    }
  }, [center]);

  return (
    <View style={styles.container}>
      <WebView
        ref={webRef}
        originWhitelist={['*']}
        source={{ html }}
        onMessage={e => {
          const data = JSON.parse(e.nativeEvent.data);
          onSelect(data.lat, data.lng, data.address);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 280,
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 10,
  },
});
