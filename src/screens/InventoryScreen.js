import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5 } from '@expo/vector-icons';
import colors from '../theme/colors';

// Mock Data for Initial Inventory
const INITIAL_INVENTORY = [
    { id: '1', name: 'Organic Apples', quantity: 50, price: '$2.50/lb', category: 'Fruits' },
    { id: '2', name: 'Fresh Carrots', quantity: 120, price: '$1.00/lb', category: 'Vegetables' },
    { id: '3', name: 'Free Range Eggs', quantity: 30, price: '$4.00/doz', category: 'Dairy' },
];

export default function InventoryScreen() {
    const [inventory, setInventory] = useState(INITIAL_INVENTORY);
    const [searchQuery, setSearchQuery] = useState('');

    const renderItem = ({ item }) => (
        <View style={styles.itemCard}>
            <View style={styles.itemInfo}>
                <View style={styles.iconContainer}>
                    <FontAwesome5 name="seedling" size={20} color={colors.primary} />
                </View>
                <View>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemCategory}>{item.category}</Text>
                </View>
            </View>

            <View style={styles.itemDetails}>
                <View style={styles.detailBox}>
                    <Text style={styles.detailLabel}>Stock</Text>
                    <Text style={styles.detailValue}>{item.quantity}</Text>
                </View>
                <View style={styles.detailBox}>
                    <Text style={styles.detailLabel}>Price</Text>
                    <Text style={styles.detailValue}>{item.price}</Text>
                </View>
            </View>
        </View>
    );

    const filteredInventory = inventory.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Inventory Management</Text>
                <TouchableOpacity style={styles.addButton}>
                    <FontAwesome5 name="plus" size={16} color="#FFFFFF" />
                </TouchableOpacity>
            </View>

            <View style={styles.searchContainer}>
                <FontAwesome5 name="search" size={16} color={colors.textSecondary} style={styles.searchIcon} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search inventory..."
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
            </View>

            <FlatList
                data={filteredInventory}
                keyExtractor={item => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.listContainer}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={() => (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No items found.</Text>
                    </View>
                )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 20,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: colors.text,
    },
    addButton: {
        backgroundColor: colors.primary,
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 4,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        marginHorizontal: 20,
        marginTop: 15,
        marginBottom: 10,
        borderRadius: 10,
        paddingHorizontal: 15,
        height: 50,
        borderWidth: 1,
        borderColor: colors.border,
    },
    searchIcon: {
        marginRight: 10,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: colors.text,
    },
    listContainer: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    itemCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 15,
        marginBottom: 15,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    itemInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    iconContainer: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: colors.primary + '15',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    itemName: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
        marginBottom: 4,
    },
    itemCategory: {
        fontSize: 12,
        color: colors.textSecondary,
    },
    itemDetails: {
        flexDirection: 'row',
        gap: 15,
    },
    detailBox: {
        alignItems: 'flex-end',
    },
    detailLabel: {
        fontSize: 12,
        color: colors.textSecondary,
        marginBottom: 2,
    },
    detailValue: {
        fontSize: 14,
        fontWeight: 'bold',
        color: colors.text,
    },
    emptyContainer: {
        padding: 40,
        alignItems: 'center',
    },
    emptyText: {
        color: colors.textSecondary,
        fontSize: 16,
    }
});
