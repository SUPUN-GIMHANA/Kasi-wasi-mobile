// app/_layout.tsx
import { Stack } from 'expo-router';
import { View } from 'react-native';
import Top from './top';
import Bottom from './bottom';

export default function RootLayout() {
return (
    <View style={{ flex: 1 }}>
        <Top />
        <Stack
        screenOptions={{
            headerShown: false,
            animation: 'fade',
        }}
        />
        <Bottom />
    </View>
);
}