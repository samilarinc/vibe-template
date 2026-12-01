import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { RADIUS, SPACING, useTheme } from '@msarinc/ui';

interface ButtonProps {
    label: string;
    onPress: () => void;
    /** 'primary' is filled with the brand color, 'secondary' is outlined. */
    variant?: 'primary' | 'secondary';
    disabled?: boolean;
    /** Shows a spinner instead of the label and ignores presses. */
    busy?: boolean;
}

export default function Button({ label, onPress, variant = 'primary', disabled, busy }: ButtonProps) {
    const { colors } = useTheme();
    const primary = variant === 'primary';
    const textColor = primary ? colors.white : colors.primary;

    return (
        <Pressable
            accessibilityRole="button"
            onPress={onPress}
            disabled={disabled || busy}
            style={({ pressed }) => [
                styles.button,
                primary
                    ? { backgroundColor: pressed ? colors.primaryHover : colors.primary }
                    : { borderColor: colors.primary, borderWidth: 1, opacity: pressed ? 0.7 : 1 },
                (disabled || busy) && styles.disabled,
            ]}
        >
            {busy ? <ActivityIndicator color={textColor} /> : <Text style={[styles.label, { color: textColor }]}>{label}</Text>}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        paddingVertical: SPACING.sm + 4,
        paddingHorizontal: SPACING.md,
        borderRadius: RADIUS.md,
        alignItems: 'center',
        justifyContent: 'center',
    },
    label: { fontSize: 16, fontWeight: '600' },
    disabled: { opacity: 0.5 },
});
