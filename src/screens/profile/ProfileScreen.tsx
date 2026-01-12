import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const ProfileScreen = () => {
  const navigation = useNavigation();

  const Row = ({
    icon,
    title,
    bg,
    color,
    onPress,
    logout,
  }: any) => (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[
        styles.row,
        logout && styles.logoutRow,
      ]}
    >
      <View style={[styles.iconWrap, { backgroundColor: bg }]}>
        <Ionicons name={icon} size={18} color={color} />
      </View>

      <Text
        style={[
          styles.rowText,
          logout && styles.logoutText,
        ]}
      >
        {title}
      </Text>

      {!logout && (
        <Ionicons
          name="chevron-forward"
          size={18}
          color="#C7C7CC"
        />
      )}
    </TouchableOpacity>
  );

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* HEADER */}
      <View style={styles.header}>
        <Image
          source={require('../../assets/images/facelogo.png')}
          style={styles.avatar}
        />
        <Text style={styles.name}>Arjun Sharma</Text>
        <Text style={styles.email}>arjun.sharma@email.com</Text>
      </View>

      {/* LIST */}
      <View style={styles.list}>
        <Row
          icon="person"
          title="Edit Profile"
          bg="#EEF2FF"
          color="#2563EB"
          onPress={() => navigation.navigate('Main')}
        />

        <Row
          icon="business"
          title="My Listings"
          bg="#ECFDF5"
          color="#22C55E"
          onPress={() => navigation.navigate('Main')}
        />

        <Row
          icon="time"
          title="Booking History"
          bg="#F5F3FF"
          color="#7C3AED"
          onPress={() => navigation.navigate('Main')}
        />

        <Row
          icon="notifications"
          title="Notifications"
          bg="#FFF7ED"
          color="#F97316"
          onPress={() => navigation.navigate('Main')}
        />

        <Row
          icon="settings"
          title="Settings"
          bg="#F1F5F9"
          color="#475569"
          onPress={() => navigation.navigate('Main')}
        />

        <Row
          icon="help-circle"
          title="Help & Support"
          bg="#F1F5F9"
          color="#475569"
          onPress={() => navigation.navigate('Main')}
        />

        <Row
          icon="log-out"
          title="Logout"
          bg="#FEE2E2"
          color="#EF4444"
          logout
          onPress={() => console.log('Logout')}
        />
      </View>
    </ScrollView>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  header: {
    backgroundColor: '#2563EB',
    alignItems: 'center',
    paddingTop: 36,
    paddingBottom: 28,
  },

  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    marginBottom: 10,
  },

  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  email: {
    fontSize: 13,
    color: '#E0E7FF',
    marginTop: 2,
  },

  list: {
    paddingHorizontal: 16,
    paddingTop: 18,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 56,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },

  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  rowText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: '#111827',
  },

  logoutRow: {
    borderColor: '#FECACA',
  },

  logoutText: {
    color: '#EF4444',
    fontWeight: '600',
  },
});


export default ProfileScreen;
