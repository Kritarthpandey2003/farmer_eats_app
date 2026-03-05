import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import colors from '../../theme/colors';
import Button from '../../components/Button';
import { authAPI } from '../../api/auth';

// Utility for hour blocks
const DAYS = ['M', 'T', 'W', 'Th', 'F', 'S', 'Su'];
const DAY_MAP = ['1', '2', '3', '4', '5', '6', '7']; // Mon = 1 ... Sun = 7
const SLOTS = [
    '8:00am - 10:00am',
    '10:00am - 1:00pm',
    '1:00pm - 4:00pm',
    '4:00pm - 7:00pm',
    '7:00pm - 10:00pm'
];

export default function SignupBusinessHoursScreen({ route, navigation }) {
    const [activeDayIndex, setActiveDayIndex] = useState(null);
    const [selectedHours, setSelectedHours] = useState({}); // { '1': ['8:00am - 10:00am'] }
    const [loading, setLoading] = useState(false);

    const handleToggleSlot = (slot) => {
        if (activeDayIndex === null) return;
        const dayKey = DAY_MAP[activeDayIndex];
        const currentSlots = selectedHours[dayKey] || [];

        if (currentSlots.includes(slot)) {
            setSelectedHours({ ...selectedHours, [dayKey]: currentSlots.filter(s => s !== slot) });
        } else {
            setSelectedHours({ ...selectedHours, [dayKey]: [...currentSlots, slot] });
        }
    };

    const handleRegister = async () => {
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append('full_name', route.params?.fullName || '');
            formData.append('email', route.params?.email || '');
            formData.append('phone', route.params?.phone || '');
            formData.append('password', route.params?.password || '');
            formData.append('role', 'farmer');
            formData.append('business_name', route.params?.businessName || '');
            formData.append('informal_name', route.params?.informalName || '');
            formData.append('address', route.params?.address || '');
            formData.append('city', route.params?.city || '');
            formData.append('state', route.params?.state || '');
            formData.append('zip_code', route.params?.zipcode || '');

            // Map the DAY_MAP keys (1-7) to abbreviated days (mon, tue, wed...)
            const dayNames = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
            const formattedHours = {};
            Object.keys(selectedHours).forEach((key) => {
                const dayIndex = parseInt(key) - 1;
                formattedHours[dayNames[dayIndex]] = selectedHours[key];
            });
            formData.append('business_hours', JSON.stringify(formattedHours));

            formData.append('device_token', String('0imfnc8mVLWwsAawjYr4Rx-Af50DDqtlx'));
            formData.append('type', String('email'));
            formData.append('social_id', String('0imfnc8mVLWwsAawjYr4Rx-Af50DDqtlx'));

            if (route.params?.document) {
                // If we are on web, we might need the web specific file object
                // If expo-document-picker returned a file object directly (v12+ on web):
                if (route.params.document.file) {
                    formData.append('registration_proof', route.params.document.file);
                } else {
                    // Fallback for native and older web
                    formData.append('registration_proof', {
                        uri: route.params.document.uri,
                        name: route.params.document.name,
                        type: route.params.document.mimeType || 'application/pdf',
                    });
                }
            }

            const response = await authAPI.register(formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            if (response.success === "true" || response.success === true) {
                navigation.navigate('SignupConfirmation');
            } else {
                alert(response.message || "Registration Failed");
            }
        } catch (error) {
            alert(error.message || "Registration Failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
                <Text style={styles.headerText}>FarmerEats</Text>

                <Text style={styles.title}>Signup 4 of 4</Text>
                <Text style={styles.mainTitle}>Business Hours</Text>
                <Text style={styles.description}>
                    Choose the hours your farm is open for pickups. This will allow customers to order deliveries.
                </Text>

                <View style={styles.daysRow}>
                    {DAYS.map((day, idx) => {
                        const hasHours = selectedHours[DAY_MAP[idx]] && selectedHours[DAY_MAP[idx]].length > 0;
                        const isActive = activeDayIndex === idx;

                        return (
                            <TouchableOpacity
                                key={idx}
                                style={[
                                    styles.dayBubble,
                                    isActive ? styles.activeDayBubble : (hasHours ? styles.hasHoursBubble : null)
                                ]}
                                onPress={() => setActiveDayIndex(idx)}
                            >
                                <Text style={[
                                    styles.dayText,
                                    isActive || hasHours ? styles.activeDayText : null
                                ]}>{day}</Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                <View style={styles.slotsGrid}>
                    {SLOTS.map((slot, idx) => {
                        const isActiveDaySelected = activeDayIndex !== null
                            && selectedHours[DAY_MAP[activeDayIndex]]?.includes(slot);

                        return (
                            <TouchableOpacity
                                key={idx}
                                style={[styles.slotBubble, isActiveDaySelected && styles.activeSlotBubble]}
                                onPress={() => handleToggleSlot(slot)}
                                disabled={activeDayIndex === null}
                            >
                                <Text style={[styles.slotText, isActiveDaySelected && styles.activeSlotText]}>{slot}</Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                <View style={styles.bottomRow}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color={colors.text} />
                    </TouchableOpacity>
                    <Button
                        title="Register"
                        onPress={handleRegister}
                        loading={loading}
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
    mainTitle: { fontSize: 32, fontWeight: '700', color: colors.text, marginBottom: 20 },
    description: { fontSize: 14, color: colors.textSecondary, lineHeight: 20, marginBottom: 30 },

    daysRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },
    dayBubble: { width: 40, height: 40, borderRadius: 10, backgroundColor: colors.border, justifyContent: 'center', alignItems: 'center' },
    activeDayBubble: { backgroundColor: colors.primary },
    hasHoursBubble: { backgroundColor: colors.border },
    dayText: { fontSize: 14, color: colors.textSecondary },
    activeDayText: { color: colors.background, fontWeight: '600' },

    slotsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10, marginBottom: 40 },
    slotBubble: {
        width: '48%', height: 50, borderRadius: 8, backgroundColor: colors.inputBackground,
        justifyContent: 'center', alignItems: 'center', marginBottom: 10
    },
    activeSlotBubble: { backgroundColor: colors.tertiary },
    slotText: { fontSize: 14, color: colors.text },
    activeSlotText: { fontWeight: '600' },

    bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' },
    backButton: { padding: 10 },
    continueButton: { width: 200 },
});
