import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5 } from '@expo/vector-icons';
import colors from '../theme/colors';

// Mock Data for Orders
const INCOMING_ORDERS = [
    { id: '101', customer: 'John Doe', items: '3 items', total: '$45.00', status: 'Pending', time: '10 mins ago', address: '123 Main St, Springfield' },
    { id: '102', customer: 'Alice Smith', items: '1 item', total: '$12.50', status: 'Pending', time: '25 mins ago', address: '456 Elm St, Springfield' },
    { id: '105', customer: 'Bob Johnson', items: '8 items', total: '$112.00', status: 'Pending', time: '40 mins ago', address: '789 Oak Ave, Springfield' },
];

const PAST_ORDERS = [
    { id: '103', customer: 'Fresh Market', items: '15 items', total: '$210.00', status: 'Accepted', time: '1 hour ago', address: 'Market Square' },
    { id: '104', customer: 'Emma Wilson', items: '5 items', total: '$68.00', status: 'Completed', time: '3 hours ago', address: '10 Pine Ln, Springfield' },
    { id: '100', customer: 'Sara Lee', items: '2 items', total: '$18.00', status: 'Declined', time: 'Yesterday', address: '55 Cedar St, Springfield' },
];

export default function OrdersScreen() {
    const [activeTab, setActiveTab] = useState('Incoming'); // 'Incoming' or 'Past'

    const renderOrderItem = ({ item }) => (
        <View style={styles.orderCard}>
            <View style={styles.orderHeader}>
                <View>
                    <Text style={styles.orderCustomer}>{item.customer}</Text>
                    <Text style={styles.orderId}>Order #{item.id}</Text>
                </View>
                <Text style={styles.orderTime}>{item.time}</Text>
            </View>

            <View style={styles.addressContainer}>
                <FontAwesome5 name="map-marker-alt" size={12} color={colors.textSecondary} />
                <Text style={styles.addressText}>{item.address}</Text>
            </View>

            <View style={styles.orderDetails}>
                <Text style={styles.orderItems}>{item.items}</Text>
                <Text style={styles.orderTotal}>{item.total}</Text>
            </View>

            {item.status === 'Pending' ? (
                <View style={styles.actionButtons}>
                    <TouchableOpacity style={[styles.actionBtn, styles.declineBtn]}>
                        <Text style={styles.declineText}>Decline</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.actionBtn, styles.acceptBtn]}>
                        <Text style={styles.acceptText}>Accept</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <View style={[
                    styles.statusBadge,
                    {
                        backgroundColor: item.status === 'Completed' ? '#E8F5E9' :
                            item.status === 'Declined' ? '#FFEBEE' : '#FFF3E0'
                    }
                ]}>
                    <Text style={[
                        styles.statusText,
                        {
                            color: item.status === 'Completed' ? '#4CAF50' :
                                item.status === 'Declined' ? '#F44336' : '#FFA000'
                        }
                    ]}>
                        {item.status}
                    </Text>
                </View>
            )}
        </View>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Orders</Text>
            </View>

            <View style={styles.tabContainer}>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'Incoming' && styles.activeTab]}
                    onPress={() => setActiveTab('Incoming')}
                >
                    <Text style={[styles.tabText, activeTab === 'Incoming' && styles.activeTabText]}>
                        Incoming ({INCOMING_ORDERS.length})
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'Past' && styles.activeTab]}
                    onPress={() => setActiveTab('Past')}
                >
                    <Text style={[styles.tabText, activeTab === 'Past' && styles.activeTabText]}>
                        Past Orders
                    </Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={activeTab === 'Incoming' ? INCOMING_ORDERS : PAST_ORDERS}
                keyExtractor={item => item.id}
                renderItem={renderOrderItem}
                contentContainerStyle={styles.listContainer}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={() => (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No orders found.</Text>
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
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        marginBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    tab: {
        flex: 1,
        paddingVertical: 15,
        alignItems: 'center',
        borderBottomWidth: 2,
        borderBottomColor: 'transparent',
    },
    activeTab: {
        borderBottomColor: colors.primary,
    },
    tabText: {
        fontSize: 16,
        fontWeight: '500',
        color: colors.textSecondary,
    },
    activeTabText: {
        color: colors.primary,
        fontWeight: '700',
    },
    listContainer: {
        paddingBottom: 20,
    },
    orderCard: {
        backgroundColor: '#FFFFFF',
        marginHorizontal: 20,
        marginBottom: 15,
        padding: 15,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    orderHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 8,
    },
    orderCustomer: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
    },
    orderId: {
        fontSize: 12,
        color: colors.textSecondary,
        marginTop: 2,
    },
    orderTime: {
        fontSize: 12,
        color: colors.textSecondary,
    },
    addressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    addressText: {
        fontSize: 12,
        color: colors.textSecondary,
        marginLeft: 6,
    },
    orderDetails: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 15,
        paddingBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    orderItems: {
        fontSize: 14,
        color: colors.textSecondary,
    },
    orderTotal: {
        fontSize: 14,
        fontWeight: 'bold',
        color: colors.primary,
    },
    actionButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    actionBtn: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: 'center',
    },
    declineBtn: {
        backgroundColor: '#F5F5F5',
        marginRight: 10,
    },
    acceptBtn: {
        backgroundColor: colors.primary,
    },
    declineText: {
        color: colors.textSecondary,
        fontWeight: '600',
    },
    acceptText: {
        color: '#FFFFFF',
        fontWeight: '600',
    },
    statusBadge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '600',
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
