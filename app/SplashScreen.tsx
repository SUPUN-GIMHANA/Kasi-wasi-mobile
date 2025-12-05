import React, { useEffect } from 'react';
import { View, Image, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { 
  useAnimatedStyle, 
  withSpring, 
  withRepeat, 
  withSequence,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');
const AnimatedImage = Animated.createAnimatedComponent(Image);

export default function SplashScreen() {
  const scale = useSharedValue(1);

  useEffect(() => {
    scale.value = withRepeat(
      withSequence(
        withSpring(1.15, { 
          damping: 4,
          stiffness: 100 
        }),
        withSpring(1, { 
          damping: 4,
          stiffness: 100 
        }),
        withTiming(1, { duration: 600 })
      ),
      -1,
      true
    );
  }, [scale]);

  const heartbeatStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  return (
    <View style={styles.container}>
      {/* Background Gradient */}
      <LinearGradient
        colors={['#FF9C00', '#FFCA44', '#FFC941', '#FAA51F']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
      />

      {/* Background Shapes */}
      <View style={StyleSheet.absoluteFill}>
        {/* Top Left - First Layer */}
        <Image
          source={require('../assets/images/Subtract.png')}
          style={[styles.shape, {
            top: -width * 0.2,
            left: -width * 0.2,
            transform: [
              { rotate: '30deg' },
              { scale: 0.9 }
            ]
          }]}
          resizeMode="contain"
        />
        {/* Top Left - Second Layer */}
        <Image
          source={require('../assets/images/Subtract.png')}
          style={[styles.shape, {
            top: -width * 0.1,
            left: -width * 0.15,
            transform: [
              { rotate: '-15deg' },
              { scale: 0.7 }
            ],
            opacity: 0.15
          }]}
          resizeMode="contain"
        />
        {/* Top Right */}
        <Image
          source={require('../assets/images/Subtract.png')}
          style={[styles.shape, {
            top: -width * 0.15,
            right: -width * 0.25,
            transform: [
              { rotate: '-45deg' },
              { scale: 0.85 }
            ]
          }]}
          resizeMode="contain"
        />
        {/* Bottom Left */}
        <Image
          source={require('../assets/images/Subtract.png')}
          style={[styles.shape, {
            bottom: -width * 0.25,
            left: -width * 0.2,
            transform: [
              { rotate: '45deg' },
              { scale: 0.8 }
            ]
          }]}
          resizeMode="contain"
        />
        {/* Bottom Right */}
        <Image
          source={require('../assets/images/Subtract.png')}
          style={[styles.shape, {
            bottom: -width * 0.2,
            right: -width * 0.15,
            transform: [
              { rotate: '-30deg' },
              { scale: 0.75 }
            ]
          }]}
          resizeMode="contain"
        />
      </View>

      {/* Logo */}
      <View style={styles.contentContainer}>
        <AnimatedImage
          source={require('../assets/images/logo.png')}
          style={[styles.logo, heartbeatStyle]}
          resizeMode="contain"
        />
      </View>

      {/* Bottom Text */}
      <View style={styles.bottomContainer}>
        <Image
          source={require('../assets/images/name.png')}
          style={styles.bottomText}
          resizeMode="contain"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FF9838',
  },
  shape: {
    position: 'absolute',
    width: width * 0.6,
    height: width * 0.6,
    opacity: 0.2,
    tintColor: '#FFFFFF',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: width * 0.25,
    height: width * 0.25,
    tintColor: '#FFFFFF',
  },
  bottomContainer: {
    position: 'absolute',
    bottom: height * 0.05,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  bottomText: {
    width: width * 0.3,
    height: width * 0.06,
    tintColor: '#FFFFFF',
  },
}); 