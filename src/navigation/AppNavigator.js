import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import OnboardingScreen from '../screens/OnboardingScreen';
import LoginScreen from '../screens/LoginScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';
import VerifyOTPScreen from '../screens/VerifyOTPScreen';
import ResetPasswordScreen from '../screens/ResetPasswordScreen';
import SignupWelcomeScreen from '../screens/signup/SignupWelcomeScreen';
import SignupFarmInfoScreen from '../screens/signup/SignupFarmInfoScreen';
import SignupVerificationScreen from '../screens/signup/SignupVerificationScreen';
import SignupBusinessHoursScreen from '../screens/signup/SignupBusinessHoursScreen';
import SignupConfirmationScreen from '../screens/signup/SignupConfirmationScreen';
import TabNavigator from './TabNavigator';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Onboarding"
                screenOptions={{
                    headerShown: false,
                    contentStyle: { backgroundColor: '#FFFFFF' }
                }}
            >
                <Stack.Screen name="Onboarding" component={OnboardingScreen} />
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
                <Stack.Screen name="VerifyOTP" component={VerifyOTPScreen} />
                <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />

                <Stack.Screen name="SignupWelcome" component={SignupWelcomeScreen} />
                <Stack.Screen name="SignupFarmInfo" component={SignupFarmInfoScreen} />
                <Stack.Screen name="SignupVerification" component={SignupVerificationScreen} />
                <Stack.Screen name="SignupBusinessHours" component={SignupBusinessHoursScreen} />
                <Stack.Screen name="SignupConfirmation" component={SignupConfirmationScreen} />

                <Stack.Screen name="Home" component={TabNavigator} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
