import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Colors } from '../assets/colors';
import { useNavigation } from '@react-navigation/native';
const { width } = Dimensions.get('window');

export default function OnboardingScreen() {
    const navigation = useNavigation<any>();
  return (
    <View style={styles.container}>
      {/* Image Card */}
      <View style={styles.imageCard}>
        <Image
          source={require('../assets/images/onboarding.png')}
          style={styles.image}
        />
      </View>

      {/* Text Content */}
      <Text style={styles.title}>
        Discover Your Ideal PG & Room
      </Text>

      <Text style={styles.subtitle}>
        Browse verified listings, connect with trusted owners,
        and find your perfect accommodation in minutes.
      </Text>

      {/* Pagination Dots */}
      <View style={styles.dotsContainer}>
        <View style={[styles.dot, styles.activeDot]} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>

      <View style={{ flex: 1 }} />

      <TouchableOpacity style={styles.primaryButton}>
        <Text style={styles.primaryButtonText} onPress={() => navigation.navigate('Signup')}>Get Started</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.replace('Main')}>
        <Text style={styles.skipText}>Skip for now</Text>
      </TouchableOpacity>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: 24,
    paddingTop: 40,
  },

  imageCard: {
    width: width - 48,
    height: 240,
    borderRadius: 20,
    overflow: 'hidden',
    alignSelf: 'center',
    marginBottom: 32,
  },

  image: {
    width: '100%',
    height: '100%',
  },

  title: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    color: Colors.textPrimary,
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 15,
    textAlign: 'center',
    color: Colors.textSecondary,
    lineHeight: 22,
    paddingHorizontal: 10,
  },

  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.dotInactive,
    marginHorizontal: 5,
  },

  activeDot: {
    width: 22,
    backgroundColor: Colors.dotActive,
  },

  primaryButton: {
    backgroundColor: Colors.primary,
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },

  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },

  skipText: {
    textAlign: 'center',
    color: Colors.textSecondary,
    marginBottom: 24,
    fontSize: 14,
  },
});
