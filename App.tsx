import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from '@msarinc/ui';
import '@/i18n';
import AppNavigator from '@/navigation/AppNavigator';
import { APP_PALETTES } from '@/theme/palettes';
import { AuthProvider } from '@/contexts/AuthContext';

function AppBody() {
    const { theme } = useTheme();
    return (
        <AuthProvider>
            <AppNavigator />
            <StatusBar style={theme === 'light' ? 'dark' : 'light'} />
        </AuthProvider>
    );
}

export default function App() {
    return (
        <SafeAreaProvider>
            <ThemeProvider defaultTheme="system" palettes={APP_PALETTES} waitUntilHydrated>
                <AppBody />
            </ThemeProvider>
        </SafeAreaProvider>
    );
}
