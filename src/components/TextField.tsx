import React from 'react';
import { StyleSheet, TextInput, TextInputProps } from 'react-native';
import { RADIUS, SPACING, useTheme } from '@msarinc/ui';

/** A text input in the app's colors; takes every TextInput prop. */
export default function TextField(props: TextInputProps) {
    const { colors } = useTheme();
    return (
        <TextInput
            placeholderTextColor={colors.textMuted}
            {...props}
            style={[styles.input, { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border }, props.style]}
        />
    );
}

const styles = StyleSheet.create({
    input: {
        borderWidth: 1,
        borderRadius: RADIUS.md,
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm + 4,
        fontSize: 16,
    },
});
