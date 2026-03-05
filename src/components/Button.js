import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import colors from '../theme/colors';

export default function Button({ title, onPress, style, textStyle, type = 'solid', loading = false, disabled = false, color }) {
    const isSolid = type === 'solid';
    const bgColor = color || colors.primary;

    return (
        <TouchableOpacity
            style={[
                styles.button,
                isSolid ? { backgroundColor: disabled ? colors.border : bgColor } : styles.outlineButton,
                style,
            ]}
            onPress={onPress}
            disabled={disabled || loading}
        >
            {loading ? (
                <ActivityIndicator color={isSolid ? colors.background : bgColor} />
            ) : (
                <Text
                    style={[
                        styles.text,
                        isSolid ? styles.solidText : { color: disabled ? colors.textSecondary : bgColor },
                        textStyle,
                    ]}
                >
                    {title}
                </Text>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        paddingHorizontal: 20,
        width: '100%',
    },
    outlineButton: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: colors.border,
    },
    text: {
        fontSize: 16,
        fontWeight: '600',
    },
    solidText: {
        color: colors.background,
    }
});
