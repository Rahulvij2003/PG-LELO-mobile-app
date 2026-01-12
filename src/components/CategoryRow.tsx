import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const categories = [
  { label: 'PGs', icon: 'business' },
  { label: 'Rooms', icon: 'bed' },
  { label: 'Flats', icon: 'home' },
  { label: 'Map View', icon: 'map' },
];

const CategoryRow: React.FC = () => {
  return (
    <View style={styles.row}>
      {categories.map(item => (
        <View key={item.label} style={styles.item}>
          <View style={styles.iconBox}>
            <Ionicons name={item.icon} size={20} color="#2563EB" />
          </View>
          <Text style={styles.label}>{item.label}</Text>
        </View>
      ))}
    </View>
  );
};

export default CategoryRow;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 22,
  },
  item: {
    alignItems: 'center',
    gap: 6,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
  },
});
