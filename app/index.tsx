
// App.tsx
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to your initial screen
    router.replace('/pNumber');
  }, []);

  return (
    <>
      <StatusBar style="auto" />
    </>
  );
}