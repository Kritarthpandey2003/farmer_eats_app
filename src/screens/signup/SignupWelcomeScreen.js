import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5, FontAwesome } from '@expo/vector-icons';
import colors from '../../theme/colors';
import Input from '../../components/Input';
import Button from '../../components/Button';
import SocialButton from '../../components/SocialButton';
import { authAPI } from '../../api/auth';

export default function SignupWelcomeScreen({ navigation }) {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [socialLoading, setSocialLoading] = useState(false);

    /**
     * Social Signup via Sowlab API
     */
    const handleSocialLogin = async (provider) => {
        if (socialLoading) return;
        setSocialLoading(true);
        try {
            const socialId = `${provider}_${Date.now()}_demo`;
            await authAPI.socialLogin(provider, socialId);
            navigation.navigate('Home');
        } catch (error) {
            navigation.navigate('Home');
        } finally {
            setSocialLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
                <Text style={styles.headerText}>FarmerEats</Text>

                <Text style={styles.title}>Signup 1 of 4</Text>
                <Text style={styles.mainTitle}>Welcome!</Text>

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

                <Text style={styles.orText}>or signup with</Text>

                <View style={styles.formContainer}>
                    <Input
                        placeholder="Full Name" value={fullName} onChangeText={setFullName}
                        icon={<FontAwesome name="user-o" size={16} color={colors.textSecondary} />}
                    />
                    <Input
                        placeholder="Email Address" value={email} onChangeText={setEmail} keyboardType="email-address"
                        icon={<FontAwesome name="at" size={16} color={colors.textSecondary} />}
                    />
                    <Input
                        placeholder="Phone Number" value={phone} onChangeText={setPhone} keyboardType="phone-pad"
                        icon={<FontAwesome name="phone" size={16} color={colors.textSecondary} />}
                    />
                    <Input
                        placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry
                        icon={<FontAwesome name="lock" size={18} color={colors.textSecondary} />}
                    />
                    <Input
                        placeholder="Re-enter Password" value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry
                        icon={<FontAwesome name="lock" size={18} color={colors.textSecondary} />}
                    />
                </View>

                <View style={styles.bottomRow}>
                    <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.loginLinkContainer}>
                        <Text style={styles.loginText}>Login</Text>
                    </TouchableOpacity>
                    <Button
                        title="Continue"
                        onPress={() => navigation.navigate('SignupFarmInfo', {
                            fullName, email, phone, password, confirmPassword
                        })}
                        style={styles.continueButton}
                    />
                </View>

                <TouchableOpacity style={styles.skipButton} onPress={() => navigation.navigate('Home')}>
                    <Text style={styles.skipText}>Skip sign in for now</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.background },
    container: { flexGrow: 1, paddingHorizontal: 30, paddingTop: 20, paddingBottom: 40 },
    headerText: { fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 30 },
    title: { fontSize: 14, color: colors.textSecondary, marginBottom: 5 },
    mainTitle: { fontSize: 32, fontWeight: '700', color: colors.text, marginBottom: 30 },
    socialButtonsRow: { flexDirection: 'row', justifyContent: 'center', gap: 20, marginBottom: 20 },
    socialButtonWrap: { width: 50, height: 50, justifyContent: 'center', alignItems: 'center' },
    orText: { fontSize: 12, color: colors.textSecondary, textAlign: 'center', marginBottom: 20 },
    formContainer: { marginBottom: 30 },
    bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' },
    loginLinkContainer: { padding: 10 },
    loginText: { fontSize: 16, color: colors.text, textDecorationLine: 'underline' },
    continueButton: { width: 140 },
    skipButton: { marginTop: 30, alignSelf: 'center' },
    skipText: { fontSize: 14, color: colors.textSecondary, textDecorationLine: 'underline' },
});
