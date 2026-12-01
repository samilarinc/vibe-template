import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Trash2 } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { Palette, RADIUS, SPACING, useTheme } from '@msarinc/ui';
import { RootStackParamList } from '@/navigation/types';
import { useAuth } from '@/contexts/AuthContext';
import { addNote, deleteNote, listNotes, Note } from '@/services/notes';
import Screen from '@/components/Screen';
import Button from '@/components/Button';
import TextField from '@/components/TextField';

type Props = NativeStackScreenProps<RootStackParamList, 'Notes'>;

/** Example of a screen that reads and writes Supabase data: the signed-in user's own notes. */
export default function NotesScreen({ navigation }: Props) {
    const { colors } = useTheme();
    const { t } = useTranslation();
    const { user, loading: authLoading } = useAuth();
    const styles = getStyles(colors);

    const [notes, setNotes] = useState<Note[]>([]);
    const [draft, setDraft] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const reload = useCallback(async () => {
        try {
            setNotes(await listNotes());
            setError(null);
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (user) reload();
    }, [user, reload]);

    const add = async () => {
        if (!draft.trim()) return;
        setSaving(true);
        try {
            await addNote(draft.trim());
            setDraft('');
            await reload();
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setSaving(false);
        }
    };

    const remove = async (id: string) => {
        try {
            await deleteNote(id);
            await reload();
        } catch (e) {
            setError((e as Error).message);
        }
    };

    if (authLoading) return <ActivityIndicator style={styles.spinner} color={colors.primary} />;

    if (!user) {
        return (
            <Screen>
                <Text style={styles.muted}>{t('notes.signInFirst')}</Text>
                <Button label={t('notes.goToAccount')} onPress={() => navigation.navigate('Account')} />
            </Screen>
        );
    }

    return (
        <Screen>
            <View style={styles.row}>
                <View style={styles.grow}>
                    <TextField value={draft} onChangeText={setDraft} placeholder={t('notes.placeholder')} onSubmitEditing={add} />
                </View>
                <Button label={t('notes.add')} onPress={add} busy={saving} disabled={!draft.trim()} />
            </View>

            {error && <Text style={styles.error}>{error}</Text>}
            {loading && <ActivityIndicator color={colors.primary} />}
            {!loading && notes.length === 0 && <Text style={styles.muted}>{t('notes.empty')}</Text>}

            {notes.map((note) => (
                <View key={note.id} style={styles.note}>
                    <Text style={styles.noteText}>{note.text}</Text>
                    <Pressable accessibilityLabel={t('notes.delete')} onPress={() => remove(note.id)} hitSlop={8}>
                        <Trash2 size={18} color={colors.danger} />
                    </Pressable>
                </View>
            ))}
        </Screen>
    );
}

const getStyles = (colors: Palette) =>
    StyleSheet.create({
        spinner: { marginTop: SPACING.xl },
        row: { flexDirection: 'row', gap: SPACING.sm, alignItems: 'center' },
        grow: { flex: 1 },
        muted: { fontSize: 15, color: colors.textMuted },
        error: { fontSize: 14, color: colors.danger },
        note: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: SPACING.md,
            padding: SPACING.md,
            borderRadius: RADIUS.md,
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.border,
        },
        noteText: { flex: 1, fontSize: 16, color: colors.text },
    });
