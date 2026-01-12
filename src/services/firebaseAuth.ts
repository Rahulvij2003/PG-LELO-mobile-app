import auth from '@react-native-firebase/auth';

let confirmationResult: any = null;

export const sendPhoneOTP = async (phone: string) => {
  try {
    console.log('Sending OTP to:', phone);

    confirmationResult = await auth().signInWithPhoneNumber(phone);

    console.log('OTP SENT SUCCESSFULLY');
    return true;
  } catch (error) {
    console.log('OTP SEND FAILED:', error);
    throw error;
  }
};


export const verifyPhoneOTP = async (code: string) => {
  try {
    console.log('Verifying OTP:', code);

    if (!confirmationResult) {
      throw new Error('OTP not sent');
    }

    const userCredential = await confirmationResult.confirm(code);

    console.log('OTP VERIFIED SUCCESSFULLY');

    const firebaseToken = await userCredential.user.getIdToken();
    console.log('Firebase Token:', firebaseToken);

    return firebaseToken;
  } catch (error) {
    console.log('OTP VERIFICATION FAILED:', error);
    throw error;
  }
};

