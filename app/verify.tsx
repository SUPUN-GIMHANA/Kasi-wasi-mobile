import React, { useState, useRef } from 'react';
// eslint-disable-next-line import/no-duplicates
import { Text, StyleSheet, Image, View, TextInput, TouchableOpacity, Keyboard, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
// eslint-disable-next-line import/no-duplicates
import { KeyboardAvoidingView, TouchableWithoutFeedback, Platform } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

const { width } = Dimensions.get('window');
const step = 2;
const totalSteps = 3;
const progressWidth = `${(step / totalSteps) * 100}%`;
const CORRECT_OTP = ['1', '1', '1', '1']; // The correct OTP

export default function Verify() {
    useLocalSearchParams();
    const [otp, setOtp] = useState(['', '', '', '']);
    const [error, setError] = useState('');
    const inputs = useRef<(TextInput | null)[]>([]);
    const router = useRouter();

    const handleChange = (text: string, index: number) => {
        const newOtp = [...otp];
        newOtp[index] = text;
        setOtp(newOtp);
        setError('');

        if (text && index < 3) {
            inputs.current[index + 1]?.focus();
        }
    };

    const handleKeyPress = (e: any, index: number) => {
        if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
            inputs.current[index - 1]?.focus();
        }
    };

    const handleVerify = () => {
        if (otp.some(digit => digit === '')) {
            setError('Please enter complete OTP');
            return;
        }

        // Check if OTP matches the correct one
        if (otp.join('') !== CORRECT_OTP.join('')) {
            setError('Invalid OTP. Please try again');
            return;
        }

        // If OTP is correct, navigate to Sign In
        router.push('/Card');
    };

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
                <LinearGradient colors={['#FAA51F', '#FFC941', '#FFC941', '#FAA51F']} style={styles.container} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }}>
                    <Image style={styles.logo} source={require('assets/bar/KasiWasiLogo.png')}/>
                    
                    <View style={styles.card}>
                        <Text style={styles.heading}>Verify</Text>
                        <Image source={require('assets/bar/verifyImage.png')} style={styles.illustration} resizeMode="contain" />
                        
                        {/* Horizontal OTP Input Boxes */}
                        <View style={styles.otpContainer}>
                            {[0, 1, 2, 3].map((index) => (
                                <TextInput key={index} ref={(ref) => { inputs.current[index] = ref; }} 
                                    style={styles.otpInput} keyboardType="number-pad" 
                                    maxLength={1} value={otp[index]} 
                                    onChangeText={(text) => handleChange(text, index)} 
                                    onKeyPress={(e) => handleKeyPress(e, index)} 
                                    selectTextOnFocus  />
                            ))}
                        </View>

                        {error ? <Text style={styles.errorText}>{error}</Text> : null}

                        <View style={styles.otpTextContainer}>
                            <Text style={styles.text1}>Didn&apos;t receive an OTP?</Text>
                            <TouchableOpacity>
                                <Text style={styles.text2}>Resend OTP</Text>
                            </TouchableOpacity>
                        </View>
                        
                        <TouchableOpacity style={styles.buttonWrapper} onPress={handleVerify}>
                            <LinearGradient colors={['#15153D', '#2196F3']} style={styles.button}>
                                <Text style={styles.buttonText}>VERIFY</Text>
                            </LinearGradient>
                        </TouchableOpacity>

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
        errorText: {
        color: 'red',
        textAlign: 'center',
        marginTop: 10,
    },
container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop:'-12%'
},
heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#00244B',
},
card: {
    marginTop: 68,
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
    width: '100%',
    height: '100%'
},
illustration: {
    width: 300,
    height: 250,
    marginBottom: 20,
},
logo: {
    marginTop: '70%'
},
otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: width * 0.7,
    marginBottom: 30,
    marginTop:-20
},
otpInput: {
    width: 56,
    height: 56,
    borderRadius: 10,
    backgroundColor: 'white',
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
    borderWidth: 1,
    borderColor: '#ddd',
},
otpTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
},
text1: {
    color: '#958D8D',
},
text2: {
    color: '#0E86D4',
    marginLeft: 5,
},
buttonWrapper: {
    width: '80%',
    marginTop: 34,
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
    marginTop: 50,
},
progressFill: {
    height: '100%',
    backgroundColor: '#2196F3',
},
});