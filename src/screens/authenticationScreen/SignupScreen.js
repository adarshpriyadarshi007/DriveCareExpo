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

export default function SignupScreen({ navigation }) {
  const [fullname, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  function handleButtonContinue() {
    if (!mobileNumber || !password) {
      setErrorMessage('Please enter mobile number and password');
      setShowAlert(true);
      return;
    }
    console.log('Sign Up pressed', { fullname, mobileNumber, email, password });
    // Add sign-up logic here
  }

  function handleButtonContinueWithGoogle() {
    console.log('Google login pressed');
    // Add Google login logic here
  }

  function handleButtonContinueWithApple() {
    console.log('Apple login pressed');
    // Add Apple login logic here
  }

  function handleLogin() {
    console.log('Navigate to Login screen');
    navigation.navigate('Login');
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
          <AppHeader title="Create Account" subtitle="Signup to get started" />
          <View style={styles.form}>
            <AppInput
              label="Full Name"
              value={fullname}
              onChangeText={setFullName}
              placeholder="Enter your full name"
              keyboardType="default"
              icon={{ type: 'font-awesome', name: 'user', size: 18 }}
            />
            <AppInput
              label="Mobile Number"
              value={mobileNumber}
              onChangeText={setMobileNumber}
              placeholder="Enter your mobile number"
              keyboardType="phone-pad"
              icon={{ type: 'font-awesome', name: 'phone', size: 18 }}
            />
            <AppInput
              label="Email (Optional)"
              value={email}
              onChangeText={setEmail}
              placeholder="Enter email address"
              keyboardType="email-address"
              icon={{ type: 'font-awesome', name: 'envelope', size: 18 }}
            />
            <AppInput
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Enter password"
              secureTextEntry={true}
              keyboardType="default"
              icon={{ type: 'font-awesome', name: 'lock', size: 18 }}
            />

            <AppButton buttonName="Sign Up" buttonThemeType="primary" onPress={handleButtonContinue} />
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
              <Text style={styles.signupText}>Already have an account? </Text>
              <Text style={styles.signupLink} onPress={handleLogin}>Login</Text>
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
