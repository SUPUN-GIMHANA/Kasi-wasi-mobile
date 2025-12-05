import React, { useState } from 'react';
import { Text, StyleSheet, Image, View, TextInput, TouchableOpacity, KeyboardAvoidingView, TouchableWithoutFeedback, Keyboard, Platform, Dimensions, FlatList, Modal, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, Stack } from 'expo-router';
import { countryCodes, CountryCode } from '../data/countryCodes';

const step = 1;
const totalSteps = 3;
const progressWidth = `${(step / totalSteps) * 100}%`;
const { width } = Dimensions.get('window');

export default function PNumber() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [selectedCode, setSelectedCode] = useState<CountryCode>(countryCodes.find(c => c.code === '+94') ?? countryCodes[0]);
  const [modalVisible, setModalVisible] = useState(false);
  const [search, setSearch] = useState('');

  const handleSubmit = () => {
    if (!selectedCode?.code) {
      alert('Please select a country code');
      return;
    }
    const n = selectedCode.numbercount;
    const digits = phone.trim();
    if (!new RegExp(`^\\d{${n}}$`).test(digits)) {
      alert(`Please enter a valid ${selectedCode.name} number with ${n} digits`);
      return;
    }
    if (selectedCode.code === '+94' && digits.startsWith('0')) {
      alert('Sri Lankan numbers must be 9 digits without the leading 0');
      return;
    }
    router.push(`/verify?code=${selectedCode.code}&phone=${digits}`);
  };

  const filteredCodes = countryCodes.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.code.includes(search)
  );

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <Stack.Screen options={{ headerShown: false }} />
        <LinearGradient colors={['#FAA51F', '#FFC941', '#FFC941', '#FAA51F']} style={styles.container} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }}>
          <Image style={styles.logo} source={require('assets/bar/KasiWasiLogo.png')} />
          <View style={styles.card}>
            <Text style={styles.heading}>Verify Your Phone Number</Text>
            <Image source={require('assets/bar/submitImage.png')} style={styles.illustration} resizeMode="contain" />
            <View style={{ flexDirection: 'row', width: '80%', marginBottom: 20 }}>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  borderRadius: 10,
                  borderWidth: 1,
                  borderColor: '#ddd',
                  paddingHorizontal: 10,
                  justifyContent: 'center',
                  marginRight: 8
                }}
                onPress={() => setModalVisible(true)}
              >
                <Text style={{ fontSize: 16 }}>{selectedCode.code}</Text>
              </TouchableOpacity>
              <TextInput
                placeholder="Enter the mobile number"
                placeholderTextColor="#999"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={(t) => setPhone(t.replace(/\D/g, ''))}
                style={styles.input}
                maxLength={selectedCode.numbercount}
              />
            </View>
            <TouchableOpacity style={styles.buttonWrapper} onPress={handleSubmit}>
              <LinearGradient colors={['#15153D', '#2196F3']} style={styles.button}>
                <Text style={styles.buttonText}>SUBMIT</Text>
              </LinearGradient>
            </TouchableOpacity>
            <View style={styles.progressBarContainer}>
              <View style={[styles.progressFill, { width: progressWidth }]} />
            </View>
          </View>
        </LinearGradient>
        <Modal visible={modalVisible} animationType="slide" transparent>
          <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center' }}>
            <View style={{ backgroundColor: 'white', marginHorizontal: 20, borderRadius: 10, maxHeight: '80%' }}>
              <TextInput
                placeholder="Search country"
                value={search}
                onChangeText={setSearch}
                style={{
                  borderBottomWidth: 1,
                  borderColor: '#ddd',
                  padding: 10
                }}
              />
              <FlatList
                data={filteredCodes}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                  <Pressable
                    onPress={() => {
                      setSelectedCode(item);
                      setModalVisible(false);
                      setSearch('');
                      setPhone('');
                    }}
                    style={{ padding: 15, borderBottomWidth: 1, borderColor: '#eee' }}
                  >
                    <Text>{`${item.name} (${item.code})`}</Text>
                  </Pressable>
                )}
              />
              <TouchableOpacity onPress={() => setModalVisible(false)} style={{ padding: 15, alignItems: 'center' }}>
                <Text style={{ color: 'red' }}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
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
    marginTop: '-12%'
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
    marginTop: -20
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
    marginTop: 78,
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
  input: {
    backgroundColor: 'white',
    flex: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd'
  }
});
