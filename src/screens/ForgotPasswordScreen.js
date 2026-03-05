import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5 } from '@expo/vector-icons';
import colors from '../theme/colors';
import Input from '../components/Input';
import Button from '../components/Button';
import { authAPI } from '../api/auth';

export default function ForgotPasswordScreen({ navigation }) {
    const [phone, setPhone] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSendCode = async () => {
        if (!phone) return alert("Please enter your phone number");
        setLoading(true);
        try {
            const response = await authAPI.forgotPassword(phone);
            if (response.success === "true" || response.success === true) {
                navigation.navigate('VerifyOTP');
            } else {
                alert(response.message || "Error sending code");
            }
        } catch (error) {
            alert(error.message || "Action failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
                <Text style={styles.headerText}>FarmerEats</Text>

                <View style={styles.titleContainer}>
                    <Text style={styles.title}>Forgot Password?</Text>
                    <View style={styles.subtitleRow}>
                        <Text style={styles.subtitle}>Remember your password? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Text style={styles.loginLink}>Login</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.formContainer}>
                    <Input
                        placeholder="Phone Number"
                        value={phone}
                        onChangeText={setPhone}
                        keyboardType="phone-pad"
                        icon={<FontAwesome5 name="phone-alt" size={16} color={colors.textSecondary} />}
                    />

                    <Button
                        title="Send Code"
                        onPress={handleSendCode}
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
