import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Text } from 'react-native';
import colors from '../theme/colors';

export default function Input({
    placeholder,
    value,
    onChangeText,
    secureTextEntry,
    keyboardType = 'default',
    icon,
    rightAction,
    rightActionText,
    style,
}) {
    return (
        <View style={[styles.container, style]}>
            {icon && <View style={styles.iconContainer}>{icon}</View>}
            <TextInput
                style={styles.input}
                placeholder={placeholder}
                placeholderTextColor={colors.textSecondary}
                value={value}
                onChangeText={onChangeText}
                secureTextEntry={secureTextEntry}
                keyboardType={keyboardType}
                autoCapitalize="none"
            />
            {rightActionText && (
                <TouchableOpacity onPress={rightAction} style={styles.rightAction}>
                    <Text style={styles.rightActionText}>{rightActionText}</Text>
                </TouchableOpacity>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 50,
        backgroundColor: colors.inputBackground,
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
        marginBottom: 15,
    },
    iconContainer: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        height: '100%',
        color: colors.text,
        fontSize: 14,
    },
    rightAction: {
        marginLeft: 10,
    },
    rightActionText: {
        color: colors.primary,
        fontSize: 14,
        fontWeight: '500',
    }
});
