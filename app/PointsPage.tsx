import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Dimensions,Image, Keyboard, TouchableWithoutFeedback } from 'react-native';

const { width } = Dimensions.get('window');

export default function PointsPage() {
  const [userId, setUserId] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '']);
  const [timer, setTimer] = useState(59);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selected, setSelected] = useState('Star Points');
  const [otpSent, setOtpSent] = useState(false);
  const inputs = Array(5)
    .fill(null)
    // eslint-disable-next-line react-hooks/rules-of-hooks
    .map(() => useRef<TextInput>(null));

  useEffect(() => {
    if (otpSent && timer > 0) {
      const interval = setInterval(() => setTimer(t => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [otpSent, timer]);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <View style={styles.bg}>
      <View style={styles.card}>
        <Text style={styles.title}>Connect my loyalty</Text>

        {/* Dropdown */}
        <View style={{ width: '100%', position: 'relative', marginBottom: 16 }}>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setDropdownOpen(!dropdownOpen)}
            activeOpacity={0.8}
          >
            <Text style={styles.dropdownText}>{selected}</Text>
            <Image style={styles.vlogo} source={require('assets/bar/Vector1.png')} />
          </TouchableOpacity>

          {dropdownOpen && (
            <View style={styles.dropdownMenu}>
              {['Star Points', 'Kasi Points'].map(option => (
                <TouchableOpacity
                  key={option}
                  style={styles.dropdownOption}
                  onPress={() => {
                    setSelected(option);
                    setDropdownOpen(false);
                  }}
                >
                  <Text style={styles.dropdownOptionText}>{option}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* User ID Input */}
        <TextInput
          style={styles.input}
          placeholder="Enter User ID"
          value={userId}
          onChangeText={setUserId}
          placeholderTextColor="#888"
        />

        {!otpSent ? (
          <TouchableOpacity
            style={styles.confirmBtn}
            activeOpacity={0.8}
            onPress={() => {
              setOtpSent(true);
              setTimer(59);
            }}
          >
            <Text style={styles.confirmText}>Send OTP</Text>
          </TouchableOpacity>
        ) : (
          <>
            <TouchableOpacity
              style={{ marginBottom: 4 }}
              activeOpacity={0.7}
              onPress={() => setTimer(59)}
            >
              <Text style={styles.otpLink}>Send OTP</Text>
            </TouchableOpacity>
            <Text style={styles.timer}>0:{timer.toString().padStart(2, '0')}</Text>

            <View style={styles.otpRow}>
              {otp.map((digit, idx) => (
                <TextInput
                  key={idx}
                  ref={inputs[idx]}
                  style={styles.otpBox}
                  value={digit}
                  onChangeText={(text: string) => {
                    if (/^[0-9]?$/.test(text)) {
                      const newOtp = [...otp];
                      newOtp[idx] = text;
                      setOtp(newOtp);
                      if (text && idx < 4) {
                        inputs[idx + 1].current?.focus();
                      }
                    }
                  }}
                  onKeyPress={({ nativeEvent }: { nativeEvent: { key: string } }) => {
                    if (nativeEvent.key === 'Backspace' && !otp[idx] && idx > 0) {
                      inputs[idx - 1].current?.focus();
                    }
                  }}
                  keyboardType="number-pad"
                  maxLength={1}
                  textAlign="center"
                  selectTextOnFocus
                  underlineColorAndroid="transparent"
                />
              ))}
            </View>

            <TouchableOpacity style={styles.confirmBtn} activeOpacity={0.8}>
              <Text style={styles.confirmText}>Confirm</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop:'20%',
  },
  vlogo:{
    
  },
  card: {
    width: width - 30,
    backgroundColor: 'white',
    borderRadius: 18,
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 24,
    minHeight: 800,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#15315B',
    textAlign: 'center',
    marginBottom: 28,
  },
  dropdown: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
    backgroundColor: '#fff',
  },
  dropdownText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
  },
  dropdownArrow: {
    fontSize: 22,
    color: '#000',
    fontWeight: '700',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 28,
    color: '#000',
    backgroundColor: '#fff',
  },
  otpLink: {
    color: '#15315B',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 2,
  },
  timer: {
    textAlign: 'center',
    fontSize: 16,
    color: '#22223B',
    marginBottom: 28,
    fontWeight: '500',
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    marginBottom: 32,
  },
  otpBox: {
    width: 44,
    height: 44,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    backgroundColor: '#D9D9D9',
    marginHorizontal: 6,
    fontSize: 22,
    color: '#000',
    fontWeight: '700',
    textAlign: 'center',
  },
  confirmBtn: {
    width: 180,
    backgroundColor: '#222',
    borderRadius: 999,
    paddingVertical: 14,
    marginTop: 8,
  },
  confirmText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  dropdownMenu: {
    position: 'absolute',
    top: 52, // height of dropdown button + margin
    left: 0,
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    zIndex: 10,
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  dropdownOption: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  dropdownOptionText: {
    fontSize: 16,
    color: '#000',
  },
}); 