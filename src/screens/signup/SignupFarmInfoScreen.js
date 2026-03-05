import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5, FontAwesome, Ionicons } from '@expo/vector-icons';
import colors from '../../theme/colors';
import Input from '../../components/Input';
import Button from '../../components/Button';

export default function SignupFarmInfoScreen({ route, navigation }) {
    const [businessName, setBusinessName] = useState('');
    const [informalName, setInformalName] = useState('');
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [state, setState] = useState('');
    const [zipcode, setZipcode] = useState('');

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
                <Text style={styles.headerText}>FarmerEats</Text>

                <Text style={styles.title}>Signup 2 of 4</Text>
                <Text style={styles.mainTitle}>Farm Info</Text>

                <View style={styles.formContainer}>
                    <Input
                        placeholder="Business Name" value={businessName} onChangeText={setBusinessName}
                        icon={<FontAwesome5 name="tag" size={16} color={colors.textSecondary} />}
                    />
                    <Input
                        placeholder="Informal Name" value={informalName} onChangeText={setInformalName}
                        icon={<FontAwesome5 name="smile" size={16} color={colors.textSecondary} />}
                    />
                    <Input
                        placeholder="Street Address" value={address} onChangeText={setAddress}
                        icon={<FontAwesome5 name="home" size={16} color={colors.textSecondary} />}
                    />
                    <Input
                        placeholder="City" value={city} onChangeText={setCity}
                        icon={<FontAwesome5 name="map-marker-alt" size={16} color={colors.textSecondary} />}
                    />

                    <View style={styles.row}>
                        <View style={styles.stateContainer}>
                            <Text style={[styles.stateText, !state && styles.placeholderText]}>
                                {state || 'State'}
                            </Text>
                            <FontAwesome5 name="caret-down" size={16} color={colors.textSecondary} />
                        </View>
                        <View style={styles.zipContainer}>
                            <Input
                                placeholder="Enter Zipcode" value={zipcode} onChangeText={setZipcode}
                                keyboardType="numeric" style={{ marginBottom: 0 }}
                            />
                        </View>
                    </View>
                </View>

                <View style={styles.bottomRow}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color={colors.text} />
                    </TouchableOpacity>
                    <Button
                        title="Continue"
                        onPress={() => navigation.navigate('SignupVerification', {
                            ...route.params,
                            businessName, informalName, address, city, state, zipcode
                        })}
                        style={styles.continueButton}
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.background },
    container: { flexGrow: 1, paddingHorizontal: 30, paddingTop: 20, paddingBottom: 40 },
    headerText: { fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 30 },
    title: { fontSize: 14, color: colors.textSecondary, marginBottom: 5 },
    mainTitle: { fontSize: 32, fontWeight: '700', color: colors.text, marginBottom: 40 },

    formContainer: { marginBottom: 30 },
    row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', height: 50 },
    stateContainer: {
        flex: 1,
        height: 50,
        backgroundColor: colors.inputBackground,
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        marginRight: 10,
    },
    stateText: { fontSize: 14, color: colors.text },
    placeholderText: { color: colors.textSecondary },
    zipContainer: { flex: 1.5, height: 50 },

    bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' },
    backButton: { padding: 10 },
    continueButton: { width: 200 },
});
