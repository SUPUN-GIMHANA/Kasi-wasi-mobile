
// app/_layout.tsx
import React, { useEffect, useState } from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { Slot, useSegments } from 'expo-router';
import Top from './top';
import Bottom from './bottom';
import SplashScreen from './SplashScreen';

const hideTopBottomRoutes = ['/pNumber', '/verify', '/signIn'];

export default function Layout() {
  const [loading, setLoading] = useState(true);
  const segments = useSegments();
  const path = `/${segments.join('/')}`;

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  // Check if current path starts with any of the routes where we want to hide top/bottom
  const shouldHideTopBottom = hideTopBottomRoutes.some(route => 
    path === route || path.startsWith(`${route}/`)
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {!shouldHideTopBottom && <Top />}
        <View style={styles.content}>
          <Slot />
        </View>
        {!shouldHideTopBottom && <Bottom />}
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'white',
  },
  container: {
    flex: 1,
    backgroundColor: 'white',
    position: 'relative',
  },
  content: {
    flex: 1,
  },
});