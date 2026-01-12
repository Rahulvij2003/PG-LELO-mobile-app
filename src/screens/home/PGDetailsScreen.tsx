import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const PGDetailScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageWrapper}>
          <Image
            source={require('../../assets/images/onboarding.png')}
            style={styles.image}
          />
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={22} color="#000" />
          </TouchableOpacity>

          <View style={styles.rightIcons}>
            <TouchableOpacity style={styles.iconCircle}>
              <Ionicons name="share-social-outline" size={20} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconCircle}>
              <Ionicons name="heart-outline" size={20} />
            </TouchableOpacity>
          </View>

          <View style={styles.tags}>
            <Text style={styles.boysTag}>PG for Boys</Text>
            <Text style={styles.verifiedTag}>✔ Verified</Text>
          </View>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>Sunny Side PG</Text>

          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={14} />
            <Text style={styles.locationText}>
              4th Block, Koramangala, Bangalore
            </Text>
          </View>

          <View style={styles.priceRow}>
            <View>
              <Text style={styles.label}>Monthly Rent</Text>
              <Text style={styles.price}>₹8,500 <Text style={styles.per}>/ person</Text></Text>
            </View>

            <View style={styles.rating}>
              <Ionicons name="star" size={14} color="#FACC15" />
              <Text style={styles.ratingText}>4.8</Text>
              <Text style={styles.reviewText}>(124 reviews)</Text>
              <Text style={styles.available}>Available Now</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Amenities</Text>

          <View style={styles.amenities}>
            {[
              ['wifi', 'WiFi'],
              ['snow', 'AC'],
              ['restaurant', 'Food'],
              ['shirt', 'Laundry'],
              ['tv', 'TV'],
              ['brush', 'Cleaning'],
              ['lock-closed', 'CCTV'],
              ['add', 'More'],
            ].map(([icon, label], i) => (
              <View key={i} style={styles.amenityItem}>
                <Ionicons name={icon as any} size={22} color="#2563EB" />
                <Text style={styles.amenityText}>{label}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.sectionTitle}>About this place</Text>
          <Text style={styles.about}>
            Modern and spacious PG located in the heart of Koramangala.
            Just 5 mins walk from Forum Mall. We provide home-cooked meals
            3 times a day, 24/7 power backup and high-speed internet.
            Perfect for students and working professionals.
          </Text>

          <View style={styles.ownerCard}>
            <Image
              source={require('../../assets/images/onboarding.png')}
              style={styles.ownerImg}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.ownerName}>Rahul Kumar</Text>
              <Text style={styles.ownerRating}>⭐ 4.9 Owner Rating</Text>
            </View>
            <TouchableOpacity style={styles.chatBtn}>
              <Ionicons name="chatbubble-ellipses" size={20} color="#2563EB" />
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>Location</Text>
          <View style={styles.mapBox}>
            <TouchableOpacity style={styles.mapBtn}>
              <Ionicons name="map" size={18} />
              <Text style={styles.mapText}>View on Map</Text>
            </TouchableOpacity>
          </View>

          <View style={{ height: 120 }} />
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.outlineBtn}>
          <Text style={styles.outlineText}>Schedule Visit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.primaryBtn}>
          <Text style={styles.primaryText}>Contact Owner</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  imageWrapper: { position: 'relative' },
  image: { width, height: 280 },

  backBtn: {
    position: 'absolute',
    top: 40,
    left: 16,
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 20,
  },

  rightIcons: {
    position: 'absolute',
    top: 40,
    right: 16,
    flexDirection: 'row',
    gap: 10,
  },

  iconCircle: {
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 20,
  },

  tags: {
    position: 'absolute',
    bottom: 12,
    left: 16,
    flexDirection: 'row',
    gap: 8,
  },

  boysTag: {
    backgroundColor: '#2563EB',
    color: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    fontSize: 12,
  },

  verifiedTag: {
    backgroundColor: '#22C55E',
    color: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    fontSize: 12,
  },

  content: { padding: 16 },

  title: { fontSize: 22, fontWeight: '700' },

  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 6 },
  locationText: { color: '#6B7280' },

  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },

  label: { color: '#6B7280', fontSize: 12 },
  price: { fontSize: 22, fontWeight: '700', color: '#2563EB' },
  per: { fontSize: 14, color: '#6B7280' },

  rating: { alignItems: 'flex-end' },
  ratingText: { fontWeight: '700' },
  reviewText: { color: '#6B7280', fontSize: 12 },
  available: { color: '#22C55E', fontSize: 12 },

  sectionTitle: { fontSize: 18, fontWeight: '700', marginTop: 24 },

  amenities: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
    gap: 14,
  },

  amenityItem: {
    width: (width - 64) / 4,
    alignItems: 'center',
    paddingVertical: 12,
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
  },

  amenityText: { fontSize: 12, marginTop: 6 },

  about: { color: '#374151', lineHeight: 22, marginTop: 8 },

  ownerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    padding: 12,
    borderRadius: 12,
    marginTop: 16,
  },

  ownerImg: { width: 48, height: 48, borderRadius: 24, marginRight: 12 },
  ownerName: { fontWeight: '700' },
  ownerRating: { fontSize: 12, color: '#6B7280' },

  chatBtn: {
    padding: 10,
    backgroundColor: '#E0E7FF',
    borderRadius: 20,
  },

  mapBox: {
    height: 120,
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    marginTop: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  mapBtn: {
    flexDirection: 'row',
    gap: 6,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 20,
  },

  mapText: { fontWeight: '600' },

  bottomBar: {
    position: 'absolute',
    bottom: 0,
    width,
    flexDirection: 'row',
    padding: 16,
    gap: 12,
    backgroundColor: '#fff',
  },

  outlineBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#2563EB',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  outlineText: { color: '#2563EB', fontWeight: '600' },

  primaryBtn: {
    flex: 1,
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  primaryText: { color: '#fff', fontWeight: '600' },
});


export default PGDetailScreen;
