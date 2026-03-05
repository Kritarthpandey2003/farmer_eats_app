import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import Button from '../components/Button';
import { authAPI } from '../api/auth';

export default function VerifyOTPScreen({ navigation }) {
    const [code, setCode] = useState(['', '', '', '', '']);
    const [loading, setLoading] = useState(false);
    const inputs = useRef([]);

    const handleChange = (text, index) => {
        const newCode = [...code];
        newCode[index] = text;
        setCode(newCode);

        if (text && index < 4) {
            inputs.current[index + 1].focus();
        }
    };

    const handleKeyPress = ({ nativeEvent }, index) => {
        if (nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
            inputs.current[index - 1].focus();
        }
    };

    const handleSubmit = async () => {
        const otp = code.join('');
        if (otp.length < 5) return alert("Please enter the full OTP");

        setLoading(true);
        try {
            const response = await authAPI.verifyOtp(otp);
            if (response.success === "true" || response.success === true) {
                // Pass the token (or OTP as fallback) down to Reset Password
                navigation.navigate('ResetPassword', { token: response.token || otp });
            } else {
                alert(response.message || "Invalid OTP");
            }
        } catch (error) {
            alert(error.message || "Verification failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
                <Text style={styles.headerText}>FarmerEats</Text>

                <View style={styles.titleContainer}>
                    <Text style={styles.title}>Verify OTP</Text>
                    <View style={styles.subtitleRow}>
                        <Text style={styles.subtitle}>Remember your password? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Text style={styles.loginLink}>Login</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.formContainer}>
                    <View style={styles.otpContainer}>
                        {code.map((digit, index) => (
                            <TextInput
                                key={index}
                                ref={el => inputs.current[index] = el}
                                style={styles.otpInput}
                                value={digit}
                                onChangeText={(text) => handleChange(text, index)}
                                onKeyPress={(e) => handleKeyPress(e, index)}
                                keyboardType="number-pad"
                                maxLength={1}
                            />
                        ))}
                    </View>

                    <Button
                        title="Submit"
                        onPress={handleSubmit}
                        loading={loading}
                        style={styles.submitButton}
                    />

                    <TouchableOpacity style={styles.resendContainer} onPress={() => { }}>
                        <Text style={styles.resendText}>Resend Code</Text>
                    </TouchableOpacity>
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
    otpContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },
    otpInput: { width: 55, height: 60, backgroundColor: colors.inputBackground, borderRadius: 8, fontSize: 24, textAlign: 'center', color: colors.text },
    submitButton: { marginTop: 10 },
    resendContainer: { alignItems: 'center', marginTop: 20 },
    resendText: { fontSize: 14, color: colors.text, textDecorationLine: 'underline' }
});
