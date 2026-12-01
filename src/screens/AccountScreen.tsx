import React, { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Palette, SPACING, useTheme } from '@msarinc/ui';
import { useAuth } from '@/contexts/AuthContext';
import { authService } from '@/services/auth';
import { supabaseConfigured } from '@/services/supabase';
import Screen from '@/components/Screen';
import Button from '@/components/Button';
import TextField from '@/components/TextField';

/** Sign in with an e-mail link or Google, or sign out. */
export default function AccountScreen() {
    const { colors } = useTheme();
    const { t } = useTranslation();
    const { user, loading } = useAuth();
    const styles = getStyles(colors);

    const [email, setEmail] = useState('');
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    // Runs a sign-in action and shows its error under the buttons instead of failing silently.
    const run = async (action: () => Promise<void>, success?: string) => {
        setBusy(true);
        setError(null);
        setMessage(null);
        try {
            await action();
            if (success) setMessage(success);
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setBusy(false);
        }
    };

    if (loading) return <ActivityIndicator style={styles.spinner} color={colors.primary} />;

    if (!supabaseConfigured) {
        return (
            <Screen>
                <Text style={styles.error}>{t('account.notConfigured')}</Text>
            </Screen>
        );
    }

    if (user) {
        return (
            <Screen>
                <Text style={styles.text}>{t('account.signedInAs', { email: user.email })}</Text>
                <Button label={t('account.signOut')} variant="secondary" onPress={() => run(authService.signOut)} busy={busy} />
            </Screen>
        );
    }

    return (
        <Screen>
            <TextField
                value={email}
                onChangeText={setEmail}
                placeholder={t('account.emailPlaceholder')}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
            />
            <Button
                label={t('account.sendLink')}
                onPress={() => run(() => authService.sendEmailLink(email), t('account.linkSent'))}
                disabled={!email.includes('@')}
                busy={busy}
            />
            <Text style={styles.or}>{t('account.or')}</Text>
            <Button label={t('account.google')} variant="secondary" onPress={() => run(authService.signInWithGoogle)} disabled={busy} />
            {message && <Text style={styles.text}>{message}</Text>}
            {error && <Text style={styles.error}>{error}</Text>}
        </Screen>
    );
}

const getStyles = (colors: Palette) =>
    StyleSheet.create({
        spinner: { marginTop: SPACING.xl },
        text: { fontSize: 16, color: colors.text },
        or: { textAlign: 'center', color: colors.textMuted },
        error: { fontSize: 14, color: colors.danger },
    });
