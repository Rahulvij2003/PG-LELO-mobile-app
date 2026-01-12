import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { PGItem } from '../types/pg';

interface Props {
  item: PGItem;
}

const PGCard: React.FC<Props> = ({ item }) => {
  return (
    <View style={styles.card}>
      <Image source={item.image} style={styles.image} />

      <TouchableOpacity style={styles.heart}>
        <Ionicons name="heart-outline" size={18} color="#000" />
      </TouchableOpacity>

      {item.verified && (
        <View style={styles.verified}>
          <Text style={styles.verifiedText}>Verified Owner</Text>
        </View>
      )}

      <View style={styles.content}>
        <View style={styles.row}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.price}>₹{item.price}/mo</Text>
        </View>

        <Text style={styles.location}>{item.location}</Text>
      </View>
    </View>
  );
};

export default PGCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    marginBottom: 20,
    overflow: 'hidden',
    elevation: 3,
  },
  image: {
    height: 180,
    width: '100%',
  },
  heart: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 6,
  },
  verified: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    backgroundColor: '#22C55E',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  verifiedText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    padding: 14,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2563EB',
  },
  location: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
});
