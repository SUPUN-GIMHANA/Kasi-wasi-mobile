import { Text, StyleSheet, Image, View, TextInput, TouchableOpacity , KeyboardAvoidingView, TouchableWithoutFeedback, Keyboard, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { useRouter } from 'expo-router';

const step = 3;
const totalSteps = 3;
const progressWidth = `${(step / totalSteps) * 100}%`;

export default function SignIn() {
  const router = useRouter();

  const handleSubmit = () => {
    Keyboard.dismiss();
    router.push('/Card');
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <LinearGradient colors={['#FAA51F', '#FFC941', '#FFC941', '#FAA51F']} style={styles.container} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }}>
          <Image style={styles.logo} source={require('assets/bar/KasiWasiLogo.png')} />
          
          <View style={styles.card}>
            <Text style={styles.heading}>Sign In</Text>
            <Image source={require('assets/bar/signInImage.png')} style={styles.illustration} resizeMode="contain" />
            <TextInput placeholder="Username" placeholderTextColor="#999" keyboardType="name-phone-pad" style={styles.input} />
              <TextInput placeholder="***********" placeholderTextColor="#999" keyboardType="name-phone-pad" style={styles.input} />
              <Text style={styles.fogotPassword}>Forgot Password</Text>

            <TouchableOpacity style={styles.buttonWrapper} onPress={handleSubmit}>
              <LinearGradient colors={['#15153D', '#2196F3']} style={styles.button}>
                <Text style={styles.buttonText}>SIGN IN</Text>
              </LinearGradient>
            </TouchableOpacity>

            <Text style={styles.account}>Don&apos;t have an account?<Text style={styles.signUp}> Sign Up</Text></Text>

            <View style={styles.progressBarContainer}>
              <View style={[styles.progressFill, { width: progressWidth }]} />
            </View>
          </View>
        </LinearGradient>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop:'-12%'
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
    heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#00244B',
  },
  fogotPassword:{
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#0E86D4'
  },
    card: {
    marginTop: 65,
    marginHorizontal: 20,
    backgroundColor: '#F6FBFF',
    borderRadius: 30,
    padding: 20,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    width:'100%',
    height:'100%',
  },
    illustration: {
    width: 360,
    height: 210,
    marginBottom: -20,
    marginTop:-34
  },
  logo: {
    marginTop: '70%'
  },
  input: {
  backgroundColor: 'white',
  width: '80%',
  borderRadius: 10,
  paddingHorizontal: 15,
  paddingVertical: 12,
  fontSize: 16,
  borderWidth: 1,
  borderColor: '#ddd',
  marginBottom: 20,
},
  buttonWrapper: {
    width: '80%',
    marginTop: 72,
  },
  button: {
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
    progressBarContainer: {
    width: '80%',
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
    marginTop: 26,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#2196F3',
    width: '33.33%', // step 1 of 3
  },
  account: {
    marginTop:7,
    color:'#A0A0A0',
    fontWeight: '600'

  },
  signUp: {
    color:'#0E86D4',
    fontWeight:'bold'
  }

});
