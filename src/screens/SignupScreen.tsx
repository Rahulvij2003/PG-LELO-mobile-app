import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import OTPInput from '../components/OTPInput';
import { Colors } from '../assets/colors';
import { sendPhoneOTP } from '../services/firebaseAuth';
import { useNavigation } from '@react-navigation/native';
import { useUser } from '../contexts/UserContext';

export default function SignupScreen() {
  const [phoneOTP, setPhoneOTP] = useState(false);
  const [phone, setPhone] = useState('');
  const [firebaseToken, setFirebaseToken] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const navigation = useNavigation();
  const { signup } = useUser();
  const [phoneVerified, setPhoneVerified] = useState(false);

  const handleCreateAccount = async () => {
    if (!firstName) {
      Alert.alert('Error', 'First name is required.');
      return;
    }
    if (!lastName) {
      Alert.alert('Error', 'Last name is required.');
      return;
    }
    if (phone.length !== 10) {
      Alert.alert('Error', 'Please enter a valid 10-digit phone number.');
      return;
    }
    if (!phoneVerified) {
      Alert.alert('Error', 'Phone number is not verified.');
      return;
    }

    const result = await signup({ firstName, lastName, firebaseToken, phone });
    if (result.success) {
      Alert.alert('Success', 'Account created successfully!');
      navigation.navigate('Login');
    } else {
      Alert.alert('Error', result.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>Sign up to continue using PGFinder</Text>

      <TextInput
        placeholder="First Name"
        style={styles.input}
        value={firstName}
        onChangeText={setFirstName}
      />
      <TextInput
        placeholder="Last Name"
        style={styles.input}
        value={lastName}
        onChangeText={setLastName}
      />

      {/* Phone */}
      <View style={styles.verifyRow}>
        <TextInput
          placeholder="Phone Number"
          style={styles.flexInput}
          keyboardType="phone-pad"
          value={phone}
          onChangeText={(text) => {
            setPhone(text);
            setPhoneVerified(false); 
            setPhoneOTP(false);
            setFirebaseToken('');
          }}
        />

        {phoneVerified ? (
          <Text style={{ color: 'green', fontWeight: '700', marginLeft: 8 }}>✓ Verified</Text>
        ) : (
          <TouchableOpacity
            disabled={phone.length !== 10}
            onPress={async () => {
              try {
                await sendPhoneOTP(`+91${phone}`);
                setPhoneOTP(true);
              } catch (err) {
                Alert.alert('Error', 'Failed to send OTP. Try again.');
              }
            }}
          >
            <Text style={[styles.verify, phone.length !== 10 && { color: '#9CA3AF' }]}>
              Verify
            </Text>
          </TouchableOpacity>
        )}

        {/* <TouchableOpacity
          disabled={phone.length !== 10}
          onPress={async () => {
            await sendPhoneOTP(`+91${phone}`);
            setPhoneOTP(true);
          }}
        >
          <Text style={styles.verify}>Verifyzzzzzzzzzzzzzzzz</Text>
        </TouchableOpacity> */}
      </View>
      {phoneOTP && (
        <OTPInput
          onVerified={(token: string) => {
            setFirebaseToken(token);
            setPhoneOTP(false);
            setPhoneVerified(true); 
            Alert.alert('Success', 'Phone number verified!');
          }}
        />
      )}

      <TouchableOpacity style={styles.button} onPress={handleCreateAccount}>
        <Text style={styles.buttonText}>Create Account</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.loginRow}>
        <Text style={styles.loginText}>
          Already have an account?{' '}
          <Text style={styles.loginLink} onPress={() => navigation.navigate('Login')}>
            Login
          </Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingTop: 32,
  },

  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 28,
  },

  loginRow: {
    marginTop: 20,
    alignItems: 'center',
  },

  loginText: {
    fontSize: 13,
    color: '#6B7280',
  },

  loginLink: {
    color: '#2563EB',
    fontWeight: '600',
  },

  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
  },

  input: {
    height: 54,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    paddingHorizontal: 16,
    fontSize: 14,
    color: '#111827',
    marginBottom: 14,
    backgroundColor: '#FFFFFF',
  },

  verifyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 54,
    marginBottom: 6,
    backgroundColor: '#FFFFFF',
  },

  flexInput: {
    flex: 1,
    fontSize: 14,
    color: '#111827',
  },

  verify: {
    fontSize: 13,
    color: '#2563EB',
    fontWeight: '600',
  },

  button: {
    backgroundColor: '#2563EB',
    height: 54,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 28,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
