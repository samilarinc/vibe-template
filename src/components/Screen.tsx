import React, { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SPACING } from '@msarinc/ui';

/** Scrollable page body, centered and at most 720px wide so it reads well on a desktop too. */
export default function Screen({ children }: { children: ReactNode }) {
    return (
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
            <View style={styles.column}>{children}</View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    scroll: { flexGrow: 1, padding: SPACING.md },
    column: { width: '100%', maxWidth: 720, alignSelf: 'center', gap: SPACING.md },
});
