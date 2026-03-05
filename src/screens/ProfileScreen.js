import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5 } from '@expo/vector-icons';
import colors from '../theme/colors';

// Mock User Data
const USER_DATA = {
    name: 'Green Valley Farms',
    email: 'contact@greenvalley.com',
    phone: '+1 (555) 123-4567',
    address: '123 Grower Lane, Countryside, ST 12345',
    businessHours: 'Mon - Fri: 8:00 AM - 6:00 PM',
};

export default function ProfileScreen({ navigation }) {

    const renderMenuOption = (icon, title, subtitle = null, isDestructive = false) => (
        <TouchableOpacity style={styles.menuOption}>
            <View style={styles.menuOptionLeft}>
                <View style={[styles.menuIconContainer, isDestructive && styles.destructiveIconContainer]}>
                    <FontAwesome5
                        name={icon}
                        size={16}
                        color={isDestructive ? colors.error : colors.primary}
                    />
                </View>
                <View>
                    <Text style={[styles.menuTitle, isDestructive && styles.destructiveText]}>
                        {title}
                    </Text>
                    {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
                </View>
            </View>
            {!isDestructive && <FontAwesome5 name="chevron-right" size={14} color={colors.textSecondary} />}
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Profile Setup</Text>
            </View>

            <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

                {/* Profile Header Card */}
                <View style={styles.profileCard}>
                    <View style={styles.avatarContainer}>
                        <FontAwesome5 name="store" size={40} color={colors.primary} />
                    </View>
                    <Text style={styles.profileName}>{USER_DATA.name}</Text>
                    <Text style={styles.profileEmail}>{USER_DATA.email}</Text>
                    <TouchableOpacity style={styles.editProfileBtn}>
                        <Text style={styles.editProfileText}>Edit Profile</Text>
                    </TouchableOpacity>
                </View>

                {/* Account Settings */}
                <Text style={styles.sectionTitle}>Account Settings</Text>
                <View style={styles.menuSection}>
                    {renderMenuOption('map-marker-alt', 'Business Address', USER_DATA.address)}
                    {renderMenuOption('clock', 'Business Hours', USER_DATA.businessHours)}
                    {renderMenuOption('truck', 'Delivery Settings', 'Coverage area & fees')}
                    {renderMenuOption('credit-card', 'Payout Methods', 'Manage bank accounts')}
                </View>

                {/* General Settings */}
                <Text style={styles.sectionTitle}>General</Text>
                <View style={styles.menuSection}>
                    {renderMenuOption('bell', 'Notifications', 'Push & email settings')}
                    {renderMenuOption('shield-alt', 'Privacy & Security')}
                    {renderMenuOption('headset', 'Help & Support')}
                </View>

                {/* Logout */}
                <View style={styles.logoutSection}>
                    <TouchableOpacity
                        style={styles.menuOption}
                        onPress={() => navigation.navigate('Login')}
                    >
                        <View style={styles.menuOptionLeft}>
                            <View style={[styles.menuIconContainer, styles.destructiveIconContainer]}>
                                <FontAwesome5 name="sign-out-alt" size={16} color="#F44336" />
                            </View>
                            <Text style={[styles.menuTitle, styles.destructiveText]}>Log Out</Text>
                        </View>
                    </TouchableOpacity>
                </View>

                <Text style={styles.versionText}>FarmerEats v1.0.0</Text>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 15,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: colors.text,
    },
    container: {
        paddingTop: 20,
        paddingBottom: 40,
    },
    profileCard: {
        backgroundColor: '#FFFFFF',
        marginHorizontal: 20,
        padding: 25,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 25,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    avatarContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: colors.primary + '15',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
    },
    profileName: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 5,
    },
    profileEmail: {
        fontSize: 14,
        color: colors.textSecondary,
        marginBottom: 15,
    },
    editProfileBtn: {
        paddingVertical: 8,
        paddingHorizontal: 20,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: colors.primary,
    },
    editProfileText: {
        color: colors.primary,
        fontWeight: '600',
        fontSize: 14,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: colors.textSecondary,
        textTransform: 'uppercase',
        marginHorizontal: 20,
        marginBottom: 10,
    },
    menuSection: {
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: colors.border,
        marginBottom: 25,
    },
    logoutSection: {
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: colors.border,
        marginBottom: 20,
    },
    menuOption: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 15,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    menuOptionLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    menuIconContainer: {
        width: 36,
        height: 36,
        borderRadius: 8,
        backgroundColor: colors.primary + '15',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    destructiveIconContainer: {
        backgroundColor: '#FFEBEE',
    },
    menuTitle: {
        fontSize: 16,
        color: colors.text,
        fontWeight: '500',
    },
    menuSubtitle: {
        fontSize: 12,
        color: colors.textSecondary,
        marginTop: 2,
    },
    destructiveText: {
        color: '#F44336',
    },
    versionText: {
        textAlign: 'center',
        color: colors.textSecondary,
        fontSize: 12,
        marginTop: 20,
    }
});
