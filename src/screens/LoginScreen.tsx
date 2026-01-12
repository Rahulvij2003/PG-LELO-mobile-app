import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { Colors } from '../assets/colors';
import OTPInput from '../components/OTPInput';
import { sendPhoneOTP } from '../services/firebaseAuth';
import { useUser } from '../contexts/UserContext';

export default function LoginScreen({ navigation }: any) {
  const [showOTP, setShowOTP] = useState(false);
  const [phone, setPhone] = useState('');
  const { login } = useUser();
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [phoneOTP, setPhoneOTP] = useState(false);
  const [firebaseToken, setFirebaseToken] = useState('');

  return (
    <View style={styles.container}>
      {/* Back */}
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>←</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Welcome Back!</Text>
      <Text style={styles.subtitle}>Sign in to continue your search</Text>

      {/* Phone Input */}
      <Text style={styles.label}>Phone Number</Text>
      <View style={styles.phoneRow}>
        <Text style={styles.code}>+91</Text>
        <TextInput
          placeholder="Enter your phone number"
          style={styles.input}
          keyboardType="phone-pad"
          value={phone}
          onChangeText={(text) => {
            setPhone(text);
            setPhoneVerified(false);
            setPhoneOTP(false);
            setFirebaseToken('');
            setShowOTP(false);
          }}

        />
        <TouchableOpacity
          disabled={phone.length !== 10 || phoneOTP}
          onPress={async () => {
            await sendPhoneOTP(`+91${phone}`);
            setShowOTP(true);
            setPhoneOTP(true);
          }}>
          <Text style={[
              styles.verify,
              phone.length !== 10 ? { opacity: 0.5 } : {},
            ]}>Verify</Text>
        </TouchableOpacity>
      </View>

      {showOTP && (
        <OTPInput
          onVerified={async (token: string) => {
            setFirebaseToken(token);
            setPhoneVerified(true);

            const res = await login(token);

            if (res.success) {
              navigation.replace('Main');
            } else {
              alert(res.message);
            }
          }}
        />
      )}



      {/* Button */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>LogIn</Text>
      </TouchableOpacity>

      {/* Signup */}
      <Text style={styles.footer}>
        Don’t have an account?{' '}
        <Text
          style={styles.link}
          onPress={() => navigation.navigate('Signup')}>
          Sign Up
        </Text>
      </Text>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingTop: 40,
  },

  back: {
    fontSize: 20,
    color: '#111827',
    marginBottom: 24,
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
  },

  subtitle:
    {
      fontSize: 14,
      color: '#6B7280',
      marginBottom: 28,
    },

  label: {
    fontSize: 13,
    color: '#374151',
    marginBottom: 8,
    fontWeight: '500',
  },

  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 52,
  },

  code: {
    fontSize: 14,
    color: '#111827',
    marginRight: 8,
  },

  input: {
    flex: 1,
    fontSize: 14,
    color: '#111827',
  },

  verify: {
    fontSize: 14,
    color: '#2F66F3',
    fontWeight: '600',
  },

  button: {
    backgroundColor: '#2F66F3',
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },

  footer: {
    textAlign: 'center',
    marginTop: 24,
    fontSize: 14,
    color: '#6B7280',
  },

  link: {
    color: '#2F66F3',
    fontWeight: '600',
  },
});

