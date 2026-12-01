import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ChevronRight, NotebookPen, UserRound } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { Palette, RADIUS, SPACING, useTheme } from '@msarinc/ui';
import { RootStackParamList } from '@/navigation/types';
import Screen from '@/components/Screen';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
    const { colors } = useTheme();
    const { t } = useTranslation();
    const styles = getStyles(colors);

    const cards = [
        { icon: NotebookPen, title: t('home.notes'), hint: t('home.notesHint'), go: () => navigation.navigate('Notes') },
        { icon: UserRound, title: t('home.account'), hint: t('home.accountHint'), go: () => navigation.navigate('Account') },
    ];

    return (
        <Screen>
            <Text style={styles.heading}>{t('home.welcome')}</Text>
            <Text style={styles.intro}>{t('home.intro')}</Text>
            {cards.map(({ icon: Icon, title, hint, go }) => (
                <Pressable key={title} onPress={go} style={({ pressed }) => [styles.card, pressed && { opacity: 0.7 }]}>
                    <Icon size={24} color={colors.primary} />
                    <View style={styles.cardText}>
                        <Text style={styles.cardTitle}>{title}</Text>
                        <Text style={styles.muted}>{hint}</Text>
                    </View>
                    <ChevronRight size={20} color={colors.textMuted} />
                </Pressable>
            ))}
        </Screen>
    );
}

const getStyles = (colors: Palette) =>
    StyleSheet.create({
        heading: { fontSize: 28, fontWeight: '800', color: colors.text, marginTop: SPACING.md },
        intro: { fontSize: 16, lineHeight: 24, color: colors.textMuted },
        card: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: SPACING.md,
            padding: SPACING.md,
            borderRadius: RADIUS.lg,
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.border,
        },
        cardText: { flex: 1, gap: 2 },
        cardTitle: { fontSize: 17, fontWeight: '600', color: colors.text },
        muted: { fontSize: 14, color: colors.textMuted },
    });
