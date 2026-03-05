import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import colors from '../../theme/colors';
import Button from '../../components/Button';

export default function SignupVerificationScreen({ route, navigation }) {
    const [document, setDocument] = useState(null);

    const handleDocumentPick = async () => {
        try {
            const result = await DocumentPicker.getDocumentAsync({
                type: ['application/pdf', 'image/*'],
                copyToCacheDirectory: true,
            });
            if (result.canceled === false && result.assets && result.assets.length > 0) {
                setDocument(result.assets[0]);
            }
        } catch (err) {
            console.log('Error picking document', err);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
                <Text style={styles.headerText}>FarmerEats</Text>

                <Text style={styles.title}>Signup 3 of 4</Text>
                <Text style={styles.mainTitle}>Verification</Text>

                <Text style={styles.description}>
                    Attached proof of Department of Agriculture registrations i.e. Florida Fresh, USDA Approved, USDA Organic
                </Text>

                <View style={styles.uploadRow}>
                    <Text style={styles.uploadLabel}>Attach proof of registration</Text>
                    <TouchableOpacity style={styles.cameraButton} onPress={handleDocumentPick}>
                        <FontAwesome5 name="camera" size={20} color={colors.background} />
                    </TouchableOpacity>
                </View>

                {document && (
                    <View style={styles.documentItem}>
                        <Text style={styles.documentName} numberOfLines={1}>{document.name}</Text>
                        <TouchableOpacity onPress={() => setDocument(null)}>
                            <FontAwesome5 name="times" size={16} color={colors.text} />
                        </TouchableOpacity>
                    </View>
                )}

                <View style={styles.bottomRow}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color={colors.text} />
                    </TouchableOpacity>
                    <Button
                        title="Continue"
                        onPress={() => navigation.navigate('SignupBusinessHours', {
                            ...route.params,
                            document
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
    mainTitle: { fontSize: 32, fontWeight: '700', color: colors.text, marginBottom: 20 },
    description: { fontSize: 14, color: colors.textSecondary, lineHeight: 20, marginBottom: 40 },

    uploadRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 },
    uploadLabel: { fontSize: 14, color: colors.text, fontWeight: '400' },
    cameraButton: { width: 50, height: 50, borderRadius: 25, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center' },

    documentItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: colors.inputBackground, padding: 15, borderRadius: 8, marginBottom: 20 },
    documentName: { fontSize: 14, color: colors.text, textDecorationLine: 'underline', width: '80%' },

    bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' },
    backButton: { padding: 10 },
    continueButton: { width: 200 },
});
