import React, { useRef, useState, useEffect } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { verifyPhoneOTP } from '../services/firebaseAuth';

export default function OTPInput({ onVerified }: { onVerified: (token: string) => void }) {
  const inputs = useRef<TextInput[]>([]);
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);


  useEffect(() => {
    console.log("useEffect executed");
    const code = otp.join('');
    if (code.length === 6 && !otp.includes('')) {
      handleVerify(code);
    }
  }, [otp]);

  const handleVerify = async (code: string) => {
        console.log("handleVerify executed");
    try {
      const firebaseToken = await verifyPhoneOTP(code);
      onVerified(firebaseToken);
    } catch (err) {
      console.log('OTP verification failed', err);
    }
  };

  const handleChange = (value: string, index: number) => {
    console.log("handleChange executed");
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  return (
    <View style={styles.row}>
      {[0, 1, 2, 3, 4, 5].map((_, i) => (
        <TextInput
          key={i}
          style={styles.box}
          keyboardType="number-pad"
          maxLength={1}
          ref={ref => (inputs.current[i] = ref!)}
          value={otp[i]}
          onChangeText={value => handleChange(value, i)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 12 },
  box: {
    width: 45,
    height: 50,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    textAlign: 'center',
    fontSize: 18,
  },
});

