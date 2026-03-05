import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome } from '@expo/vector-icons';
import colors from '../theme/colors';
import Input from '../components/Input';
import Button from '../components/Button';
import { authAPI } from '../api/auth';

export default function ResetPasswordScreen({ route, navigation }) {
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (!newPassword || !confirmPassword) return alert("Please fill all fields");
        if (newPassword !== confirmPassword) return alert("Passwords do not match");

        const token = route.params?.token || 'dummy_token'; // Received from OTP screen
        setLoading(true);
        try {
            const response = await authAPI.resetPassword(token, newPassword, confirmPassword);
            if (response.success === "true" || response.success === true) {
                alert("Password reset successfully");
                navigation.navigate('Login');
            } else {
                alert(response.message || "Reset Failed");
            }
        } catch (error) {
            alert(error.message || "Failed to reset password");
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
                <Text style={styles.headerText}>FarmerEats</Text>

                <View style={styles.titleContainer}>
                    <Text style={styles.title}>Reset Password</Text>
                    <View style={styles.subtitleRow}>
                        <Text style={styles.subtitle}>Remember your password? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Text style={styles.loginLink}>Login</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.formContainer}>
                    <Input
                        placeholder="New Password"
                        value={newPassword}
                        onChangeText={setNewPassword}
                        secureTextEntry
                        icon={<FontAwesome name="lock" size={18} color={colors.textSecondary} />}
                    />
                    <Input
                        placeholder="Confirm New Password"
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                        secureTextEntry
                        icon={<FontAwesome name="lock" size={18} color={colors.textSecondary} />}
                    />

                    <Button
                        title="Submit"
                        onPress={handleSubmit}
                        loading={loading}
                        style={styles.submitButton}
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.background },
    container: { flexGrow: 1, paddingHorizontal: 30, paddingTop: 20 },
    headerText: { fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 40 },
    titleContainer: { marginBottom: 40 },
    title: { fontSize: 32, fontWeight: '700', color: colors.text, marginBottom: 10 },
    subtitleRow: { flexDirection: 'row' },
    subtitle: { fontSize: 14, color: colors.textSecondary },
    loginLink: { fontSize: 14, color: colors.primary, fontWeight: '500' },
    formContainer: { marginBottom: 40 },
    submitButton: { marginTop: 20 },
});
