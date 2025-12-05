import { View, Text, StyleSheet, Image, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState, useEffect } from 'react';

export default function Card() {
  const images = [
    require('assets/bar/image3.png'),
    require('assets/bar/image4.jpg'),
    require('assets/bar/image5.jpg'),
    require('assets/bar/image2.jpg'),
    require('assets/bar/image1.jpg'),
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const opacity = useState(new Animated.Value(0))[0];
  const scale = useState(new Animated.Value(0.8))[0];

  const animate = () => {
    opacity.setValue(0);
    scale.setValue(0.8);

    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 5,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  };

  useEffect(() => {
    animate();

    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % images.length;
        animate();
        return nextIndex;
      });
    }, 3000);

    return () => clearInterval(interval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images.length, opacity, scale]);

  return (
    <View>
      <View style={styles.cardController}>
        <View style={styles.topCard}>
          <Text style={styles.welcome}>Welcome Back!</Text>
          <View style={styles.cardsbalance}>
            <LinearGradient
              colors={['#FF9F04', '#FFC942']}
              style={styles.balanceCard}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.ring1} />
              <View style={styles.ring2} />
              <View style={styles.ring3} />
              <View style={styles.ring4} />
              <Text style={styles.yourBalance}>Your Balance</Text>
              <Text style={styles.kasi}>1000 Kasi</Text>
              <Text style={styles.update}>Last update on 10 Feb 2022</Text>
            </LinearGradient>

            <LinearGradient
              colors={['#C2012D', '#DC143C']}
              style={styles.balanceCard}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.ring5} />
              <View style={styles.ring6} />
              <View style={styles.ring7} />
              <View style={styles.ring8} />
              <Text style={styles.yourBalance}>Expiring Points</Text>
              <Text style={styles.kasi}>50 Kasi</Text>
              <Text style={styles.update}>Expired on 28 Feb 2022</Text>
            </LinearGradient>

            <View style={styles.balanceCard}>
              <Animated.Image source={images[currentImageIndex]} style={[styles.cardImage, { opacity, transform: [{ scale }] }]} />
            </View>
          </View>
        </View>

        <View style={styles.bottomCard}>
          <Text style={styles.transactionsCard}>Recent Transactions</Text>
          <View>
            {[
              {
                name: 'Cargills Rewards',
                points: '+25 Points',
                kasi: '~0.005 Kasi',
                date: '2023-10-01',
                color: '#2D88DD',
              },
              {
                name: 'Arpico Privilege',
                points: '-25 Points',
                kasi: '~0.005 Kasi',
                date: '2023-10-01',
                color: '#D34627',
              },
              {
                name: 'Coupon',
                points: '-25 Points',
                kasi: '~0.005 Kasi',
                date: '2023-10-01',
                color: '#D34627',
              },
              {
                name: 'Cargills Rewards',
                points: '+25 Points',
                kasi: '~0.005 Kasi',
                date: '2023-10-01',
                color: '#2D88DD',
              },
            ].map((txn, index) => (
              <View style={styles.shop} key={index}>
                <Text style={styles.shopDesign}>{txn.name}</Text>
                <View style={styles.points}>
                  <Text style={[styles.pointsDesign, { color: txn.color }]}>
                    {txn.points}
                  </Text>
                  <View style={styles.date}>
                    <Text style={[styles.kasiDesign, { color: txn.color }]}>
                      {txn.kasi}
                    </Text>
                    <Text style={styles.dateDesign}>{txn.date}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={styles.allTransactions}>All Transactions</Text>
            <Image style={styles.arrow} source={require('assets/bar/arrow.jpg')} />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // ... (no changes in decorative ring styles, keep them as-is)
  ring1: { position: 'absolute', width: 40, height: 40, borderRadius: 20, borderWidth: 3, borderColor: 'rgba(255, 255, 255, 0.3)', top: 10, right: 10 },
  ring2: { position: 'absolute', width: 60, height: 60, borderRadius: 30, borderWidth: 4, borderColor: 'rgba(255, 255, 255, 0.2)', top: 20, right: 310 },
  ring3: { position: 'absolute', width: 30, height: 30, borderRadius: 15, borderWidth: 3, borderColor: 'rgba(255, 255, 255, 0.15)', top: 5, right: 70 },
  ring4: { position: 'absolute', width: 30, height: 30, borderRadius: 15, borderWidth: 2, borderColor: 'rgba(255, 255, 255, 0.25)', top: 50, right: 270 },
  ring5: { position: 'absolute', width: 40, height: 40, borderRadius: 20, borderWidth: 3, borderColor: 'rgba(255, 255, 255, 0.3)', top: 50, right: 40 },
  ring6: { position: 'absolute', width: 60, height: 60, borderRadius: 30, borderWidth: 4, borderColor: 'rgba(255, 255, 255, 0.2)', top: -20, right: 310 },
  ring7: { position: 'absolute', width: 30, height: 30, borderRadius: 15, borderWidth: 3, borderColor: 'rgba(255, 255, 255, 0.15)', top: 0, right: 10 },
  ring8: { position: 'absolute', width: 30, height: 30, borderRadius: 15, borderWidth: 2, borderColor: 'rgba(255, 255, 255, 0.25)', top: 70, right: 270 },

  cardController: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 'auto',
    width: '85%',
    gap: 10,
    marginTop: '-20%',
  },
  topCard: {
    width: '112%',
    height: 415,
    backgroundColor: 'white',
    borderRadius: 20,
    elevation: 5,
    marginTop: 90,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  bottomCard: {
    width: '112%',
    height: '32%',
    backgroundColor: 'white',
    borderRadius: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  cardsbalance: {
    gap: 10,
    alignItems: 'center',
  },
  balanceCard: {
    width: '92%',
    height: '28%',
    borderRadius: 20,
    elevation: 5,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3.84,
    backgroundColor: 'white',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
  },
  welcome: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 20,
    marginTop: 20,
    marginBottom: 20,
    color: '#000',
  },
  transactionsCard: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 20,
    marginTop: 20,
    marginBottom: 20,
    color: '#000',
  },
  shop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 15,
    marginBottom: 6,
  },
  points: {
    flexDirection: 'row',
  },
  date: {
    flexDirection: 'column',
  },
  shopDesign: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#325779',
  },
  pointsDesign: {
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 10,
  },
  kasiDesign: {
    fontSize: 14,
    marginBottom: 2,
    fontWeight: 'bold',
  },
  dateDesign: {
    fontSize: 10,
    color: '#576169',
    fontWeight: 'bold',
  },
  allTransactions: {
    fontSize: 15,
    fontWeight: 'bold',
    marginLeft: '60%',
    marginTop: 5,
  },
  arrow: {
    width: 16,
    height: 16,
    marginLeft: 5,
    marginTop: 5,
  },
  yourBalance: {
    fontSize: 16,
    fontWeight: '500',
    color: '#fff',
    marginBottom: 5,
    marginTop: 10,
    marginRight: '60%',
  },
  kasi: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
    marginTop: 5,
  },
  update: {
    fontSize: 12,
    fontWeight: '300',
    color: '#fff',
    marginBottom: 10,
  },
});