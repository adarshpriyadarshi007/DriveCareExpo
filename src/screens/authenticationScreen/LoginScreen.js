import React, { useState } from 'react';
import { View, StyleSheet, Text, KeyboardAvoidingView, Platform } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

import Theme from '../../constants/Theme';
import AppButton from '../../components/common/AppButton';
import AppHeader from '../../components/common/AppHeader';
import AppInput from '../../components/common/AppInput';
import ScreenWrapper from '../../components/common/ScreenWrapper';
import GoogleIcon from '../../components/common/GoogleIcon';
import AppAlert from '../../components/common/AppAlert';

export default function LoginScreen({ navigation }) {
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  function handleButtonContinue() {
    if (!mobileNumber || !password) {
      setErrorMessage('Please enter mobile number and password');
      setShowAlert(true);
      return;
    }
    console.log('Login pressed', { mobileNumber, password });
    // Add login logic here
  }

  function handleButtonContinueWithGoogle() {
    console.log('Google login pressed');
    // Add Google login logic here
  }

  function handleButtonContinueWithApple() {
    console.log('Apple login pressed');
    // Add Apple login logic here
  }

  function handleSignUp() {
    console.log('Navigate to Login screen');
    navigation.navigate('Signup');
  }
  

  return (
    <ScreenWrapper backgroundColor={Theme.backgroundColor}>
      <AppAlert
        visible={showAlert}
        title="Error"
        message={errorMessage}
        onDismiss={() => setShowAlert(false)}
      />
      <KeyboardAvoidingView
        style={styles.keyboardAvoid}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.container}>
          <AppHeader title="Welcome Back!" subtitle="Login to continue to your account" />
          <View style={styles.form}>
            <AppInput
              label="Mobile Number"
              value={mobileNumber}
              onChangeText={setMobileNumber}
              placeholder="Enter your mobile number"
              keyboardType="phone-pad"
               icon={{ type: 'font-awesome', name: 'phone', size: 18 }}
            />
           
            <AppButton buttonName="Continue" buttonThemeType="primary" onPress={handleButtonContinue} />
            <View style={styles.divider}>
              <Text style={styles.dividerText}>or</Text>
            </View>
            <AppButton
              buttonName="Login with Google"
              buttonThemeType="dark"
              onPress={handleButtonContinueWithGoogle}
              icon={<GoogleIcon size={18} />}
            />
            <AppButton
              buttonName="Login with Apple"
              buttonThemeType="light"
              onPress={handleButtonContinueWithApple}
              icon={{ type: 'font-awesome', name: 'apple', size: 18 }}
            />
            <View style={styles.signupPrompt}>
              <Text style={styles.signupText}>Don't have an account? </Text>
              <Text style={styles.signupLink} onPress={handleSignUp}>Sign Up</Text>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  keyboardAvoid: {
    flex: 1,
  },
  container: {
    width: '100%',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Theme.spacingMd,
  },
  form: {
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
  },
  divider: {
    alignItems: 'center',
    marginVertical: Theme.spacingMd,
  },
  dividerText: {
    fontSize: Theme.fontSizeMd,
    color: Theme.mutedTextColor,
  },
  signupPrompt: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: Theme.spacingMd,
  },
  signupText: {
    fontSize: Theme.fontSizeMd,
    color: Theme.textColor,
  },
  signupLink: {
    fontSize: Theme.fontSizeMd,
    color: Theme.primaryColor,
    fontWeight: Theme.fontWeightBold,
  },
});
