import { StyleSheet, Text, View } from 'react-native';
import  AuthenticationScreensNavigation from './src/navigation/AuthenticationScreensNavigation';
import OtpScreen from './src/screens/authenticationScreen/OtpScreen';


export default function App() {
  return (
    <View style={styles.container}>
    {/*< AuthenticationScreensNavigation/>*/}

    {/*<OtpScreen/>*/}
    <OtpScreen/>
    
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
