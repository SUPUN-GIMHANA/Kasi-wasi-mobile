import { View, StyleSheet, SafeAreaView, Image, TouchableOpacity } from 'react-native';
import { useRouter, usePathname } from 'expo-router';

export default function Bottom() {
  const router = useRouter();
  const pathname = usePathname();

  const routes = [
    { path: '/Card', icon: require('assets/bar/Home.png') },
    { path: '/recent', icon: require('assets/bar/Transaction.png') },
    { path: '/PointsPage', icon: require('assets/bar/offers.png') },
    { path: '/rewards', icon: require('assets/bar/Rewards.png') },
    { path: '/PointsConvertScreen', icon: require('assets/bar/points.png') },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.navBar}>
        {routes.map((route) => (
          <TouchableOpacity
            key={route.path}
            onPress={() => router.push(route.path)}
            style={styles.button}
          >
            <Image
              source={route.icon}
              style={[
                styles.icon,
                pathname === route.path && styles.activeIcon 
              ]}
            />
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'black',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '100%',
    marginBottom:'-93%'
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
  },
  button: {
    padding: 8,
  },
  icon: {
    width: 34,
    height: 34,
    tintColor: '#999',
  },
  activeIcon: {
    tintColor: '#FAA51F', 
  },
});