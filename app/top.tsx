import { View, Text, StyleSheet, SafeAreaView, Image, Dimensions } from 'react-native';
import { usePathname } from 'expo-router';

const { width } = Dimensions.get('window');

export default function Top() {
  const pathname = usePathname();
  const hideRoutes = ['/pNumber', '/verify', '/signIn'];

  if (hideRoutes.includes(pathname)) return null;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.leftSection}>
          <Image
            source={require('assets/bar/Logo.png')}
            resizeMode="contain"
            style={styles.logo}
          />
          <Image
            source={require('assets/bar/KasiWasi.png')}
            resizeMode="contain"
            style={styles.kasiWasi}
          />
        </View>

        <View style={styles.rightSection}>
          <Text style={styles.text}>Supun</Text>
          <Image
            source={require('assets/bar/Vector.png')}
            resizeMode="contain"
            style={styles.vector}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: 'black',
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 16,
    backgroundColor: 'black',
    width: '100%',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  text: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Poppins',
  },
  logo: {
    width: 30,
    height: 30,
  },
  kasiWasi: {
    width: 100,
    height: 30,
  },
  vector: {
    width: 20,
    height: 20,
  },
});
