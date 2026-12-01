import React from 'react';
import { Platform, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { UserRound } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { HeaderNavButtons, Palette, SPACING, ThemeToggle, useTheme } from '@msarinc/ui';
import { RootStackParamList } from '@/navigation/types';

// Below this width the full theme picker leaves no room for the title.
const COMPACT_BREAKPOINT = 600;

/** The bar on top of every screen: back/home on the left, title in the middle, theme and account on the right. */
export default function TopBar({ title, isHome }: { title?: string; isHome: boolean }) {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const insets = useSafeAreaInsets();
    const { colors } = useTheme();
    const { width } = useWindowDimensions();
    const { t } = useTranslation();
    const styles = getStyles(colors);

    // Opened from a direct link or after a web refresh there is no stack to pop.
    const goBack = () => (navigation.canGoBack() ? navigation.goBack() : navigation.popTo('Home'));

    return (
        <View style={[styles.container, { paddingTop: insets.top + 4 }]}>
            <View style={styles.side}>
                <HeaderNavButtons
                    showBack={!isHome}
                    onBackPress={goBack}
                    showHome={!isHome}
                    onHomePress={() => navigation.popTo('Home')}
                    labels={{ back: t('navigation.back'), home: t('navigation.home') }}
                />
            </View>
            <Text style={styles.title} numberOfLines={1}>
                {isHome ? t('app.name') : title}
            </Text>
            <View style={[styles.side, styles.sideRight]}>
                <ThemeToggle
                    compact={Platform.OS !== 'web' || width < COMPACT_BREAKPOINT}
                    includeSystem
                    labels={{
                        system: t('common:theme.system'),
                        light: t('common:theme.light'),
                        dark: t('common:theme.dark'),
                        lightsOut: t('common:theme.lights_out'),
                        accessibilityLabel: (current, next) => t('common:theme.accessibility_label', { current, next }),
                    }}
                />
                <Pressable
                    accessibilityLabel={t('navigation.account')}
                    onPress={() => navigation.navigate('Account')}
                    style={styles.iconButton}
                >
                    <UserRound size={22} color={colors.text} />
                </Pressable>
            </View>
        </View>
    );
}

const getStyles = (colors: Palette) =>
    StyleSheet.create({
        container: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: SPACING.sm,
            paddingBottom: SPACING.sm,
            backgroundColor: colors.header,
            borderBottomWidth: StyleSheet.hairlineWidth,
            borderBottomColor: colors.border,
            gap: SPACING.sm,
        },
        side: { flexDirection: 'row', alignItems: 'center', gap: SPACING.xs, minWidth: 40 },
        sideRight: { justifyContent: 'flex-end' },
        title: { flex: 1, fontSize: 18, fontWeight: '700', color: colors.text },
        iconButton: { padding: SPACING.sm },
    });
