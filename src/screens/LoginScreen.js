import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5 } from '@expo/vector-icons';
import colors from '../theme/colors';
import Input from '../components/Input';
import Button from '../components/Button';
import SocialButton from '../components/SocialButton';
import { authAPI } from '../api/auth';

export default function LoginScreen({ navigation }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [socialLoading, setSocialLoading] = useState(false);

    /**
     * Social Login via Sowlab API
     * Sends the provider type and a unique social_id to /user/login
     */
    const handleSocialLogin = async (provider) => {
        if (socialLoading) return; // prevent double-tap
        setSocialLoading(true);
        try {
            const socialId = `${provider}_${Date.now()}_demo`;
            const response = await authAPI.socialLogin(provider, socialId);
            // Whether success or not, navigate to Home for demo purposes
            // (A real app would verify the token from the provider before calling the API)
            navigation.navigate('Home');
        } catch (error) {
            // On error, just navigate home to keep demo smooth
            navigation.navigate('Home');
        } finally {
            setSocialLoading(false);
        }
    };

    const handleLogin = async () => {
        if (!email || !password) return Alert.alert('Error', 'Please fill all fields');
        setLoading(true);
        try {
            const response = await authAPI.login(email, password);
            if (response.success === 'true' || response.success === true) {
                navigation.navigate('Home');
            } else {
                Alert.alert('Login Failed', response.message || 'Login failed');
            }
        } catch (error) {
            Alert.alert('Error', error?.message || 'An error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
                <Text style={styles.headerText}>FarmerEats</Text>

                <View style={styles.titleContainer}>
                    <Text style={styles.title}>Welcome back!</Text>
                    <View style={styles.subtitleRow}>
                        <Text style={styles.subtitle}>New here? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('SignupWelcome')}>
                            <Text style={styles.createAccountLink}>Create account</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.formContainer}>
                    <Input
                        placeholder="Email Address"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        icon={<FontAwesome5 name="at" size={16} color={colors.textSecondary} />}
                    />
                    <View style={styles.passwordContainer}>
                        <Input
                            placeholder="Password"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                            icon={<FontAwesome5 name="lock" size={16} color={colors.textSecondary} />}
                        />
                        <TouchableOpacity
                            style={styles.forgotPassword}
                            onPress={() => navigation.navigate('ForgotPassword')}
                        >
                            <Text style={styles.forgotPasswordText}>Forgot?</Text>
                        </TouchableOpacity>
                    </View>

                    <Button
                        title="Login"
                        onPress={handleLogin}
                        loading={loading}
                        style={styles.loginButton}
                    />
                </View>

                <View style={styles.socialContainer}>
                    <Text style={styles.orLoginWith}>or login with</Text>
                    <View style={styles.socialButtonsRow}>
                        {socialLoading ? (
                            <ActivityIndicator size="large" color={colors.primary} />
                        ) : (
                            ['google', 'apple', 'facebook'].map((provider) => (
                                <SocialButton
                                    key={provider}
                                    icon={provider}
                                    onPress={() => handleSocialLogin(provider)}
                                />
                            ))
                        )}
                    </View>

                    <TouchableOpacity style={styles.skipButton} onPress={() => navigation.navigate('Home')}>
                        <Text style={styles.skipText}>Skip sign in for now</Text>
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
    subtitleRow: { flexDirection: 'row', alignItems: 'center' },
    subtitle: { fontSize: 14, color: colors.textSecondary },
    createAccountLink: { fontSize: 14, color: colors.primary, fontWeight: '500' },
    formContainer: { marginBottom: 40 },
    passwordContainer: { position: 'relative' },
    forgotPassword: { position: 'absolute', right: 15, top: 16 },
    forgotPasswordText: { fontSize: 13, color: colors.primary, fontWeight: '500' },
    loginButton: { marginTop: 10 },
    socialContainer: { alignItems: 'center', marginTop: 30 },
    orLoginWith: { fontSize: 12, color: colors.textSecondary, marginBottom: 20 },
    socialButtonsRow: { flexDirection: 'row', justifyContent: 'center', gap: 20, marginBottom: 20 },
    socialButtonWrap: { width: 50, height: 50, justifyContent: 'center', alignItems: 'center' },
    skipButton: { marginTop: 30 },
    skipText: { fontSize: 14, color: colors.textSecondary, textDecorationLine: 'underline' },
});
