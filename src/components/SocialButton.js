import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import colors from '../theme/colors';

export default function SocialButton({ icon, onPress }) {
    let iconName = icon;
    let iconSize = 20;
    let iconColor = '#000000';

    if (icon === 'google') {
        iconColor = '#DB4437';
    } else if (icon === 'apple') {
        iconColor = '#000000';
        iconSize = 22;
    } else if (icon === 'facebook') {
        iconName = 'facebook-f';
        iconColor = '#4267B2';
    }

    return (
        <TouchableOpacity style={styles.socialButton} onPress={onPress}>
            <FontAwesome name={iconName} size={iconSize} color={iconColor} />
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    socialButton: {
        width: 50,
        height: 50,
        borderRadius: 25,
        borderWidth: 1,
        borderColor: colors.border,
        justifyContent: 'center',
        alignItems: 'center',
    }
});
