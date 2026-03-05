import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5 } from '@expo/vector-icons';
import colors from '../../theme/colors';
import Button from '../../components/Button';

export default function SignupConfirmationScreen({ navigation }) {
    const handleComplete = () => {
        // Navigate back to Login or the main application flow
        navigation.navigate('Login');
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <View style={styles.content}>
                    <FontAwesome5 name="check" size={80} color={colors.secondary} style={styles.icon} />

                    <Text style={styles.title}>You're all done!</Text>

                    <Text style={styles.description}>
                        Hang tight! We are currently reviewing your account and will follow up with you in 2-3 business days. In the meantime, you can setup your inventory.
                    </Text>
                </View>

                <View style={styles.bottomRow}>
                    <Button
                        title="Got it!"
                        onPress={handleComplete}
                    />
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.background },
    container: { flex: 1, paddingHorizontal: 30, paddingBottom: 40 },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    icon: {
        marginBottom: 40,
    },
    title: {
        fontSize: 32,
        fontWeight: '700',
        color: colors.text,
        marginBottom: 20,
        textAlign: 'center',
    },
    description: {
        fontSize: 14,
        color: colors.textSecondary,
        textAlign: 'center',
        lineHeight: 22,
        paddingHorizontal: 20,
    },
    bottomRow: {
        marginTop: 'auto',
    },
});
