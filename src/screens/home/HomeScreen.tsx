import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import TopNavbar from '../../components/TopNavbar';
import CategoryRow from '../../components/CategoryRow';
import PGCard from '../../components/PGCard';
import { PGItem } from '../../types/pg';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
type NavProp = NativeStackNavigationProp<RootStackParamList, 'PGDetail'>;


const DATA: PGItem[] = [
  {
    id: '1',
    name: 'Sunny Side PG',
    location: '4th Block, Koramangala • 0.5km',
    price: '8500',
    rating: '4.8',
    verified: true,
    image: require('../../assets/images/onboarding.png'),
  },
  {
    id: '2',
    name: 'Elite Co-living',
    location: 'HSR Layout • 2.1km',
    price: '12000',
    rating: '4.5',
    image: require('../../assets/images/onboarding.png'),
  },
  {
    id: '3',
    name: 'Urban Nest PG',
    location: 'BTM Layout • 1.2km',
    price: '9500',
    rating: '4.6',
    image: require('../../assets/images/onboarding.png'),
  },
];

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <TopNavbar />
        <CategoryRow />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Near You</Text>
          <Text style={styles.seeAll}>See All</Text>
        </View>
        
        {DATA.map(item => (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.9}
            onPress={() => navigation.navigate('PGDetail', { id: item.id })}
          >
            <PGCard item={item} />
          </TouchableOpacity>
        ))}

      </ScrollView>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2563EB',
  },
});
