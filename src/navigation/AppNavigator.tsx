import React from 'react';
import { LinkingOptions, NavigationContainer, Theme as NavTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as Linking from 'expo-linking';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@msarinc/ui';
import { RootStackParamList } from '@/navigation/types';
import TopBar from '@/components/TopBar';
import HomeScreen from '@/screens/HomeScreen';
import NotesScreen from '@/screens/NotesScreen';
import AccountScreen from '@/screens/AccountScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

// The address of each screen on the web (https://site/notlar) and in the app (<scheme>://notlar).
const linking: LinkingOptions<RootStackParamList> = {
    prefixes: [Linking.createURL('/')],
    config: {
        screens: {
            Home: '',
            Notes: 'notlar',
            Account: 'hesap',
        },
    },
};

export default function AppNavigator() {
    const { theme, colors } = useTheme();
    const { t } = useTranslation();
    const insets = useSafeAreaInsets();

    const navTheme: NavTheme = {
        dark: theme !== 'light',
        colors: {
            primary: colors.primary,
            background: colors.background,
            card: colors.surface,
            text: colors.text,
            border: colors.border,
            notification: colors.primary,
        },
        fonts: {
            regular: { fontFamily: 'System', fontWeight: '400' },
            medium: { fontFamily: 'System', fontWeight: '500' },
            bold: { fontFamily: 'System', fontWeight: '700' },
            heavy: { fontFamily: 'System', fontWeight: '900' },
        },
    };

    return (
        <NavigationContainer
            theme={navTheme}
            linking={linking}
            documentTitle={{
                formatter: (options) => (options?.title ? `${options.title} · ${t('app.name')}` : t('app.name')),
            }}
        >
            <Stack.Navigator
                initialRouteName="Home"
                screenOptions={{
                    // Edge to edge on Android: keep every screen above the system navigation bar.
                    contentStyle: { paddingBottom: insets.bottom, backgroundColor: colors.background },
                    header: ({ options, route }) => <TopBar title={options.title} isHome={route.name === 'Home'} />,
                }}
            >
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="Notes" component={NotesScreen} options={{ title: t('notes.title') }} />
                <Stack.Screen name="Account" component={AccountScreen} options={{ title: t('account.title') }} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
