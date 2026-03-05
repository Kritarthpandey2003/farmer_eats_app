import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';

// Mock Data
const QUICK_STATS = [
    { id: '1', title: 'Total Earnings', value: '$1,240.50', icon: 'dollar-sign', color: '#4CAF50' },
    { id: '2', title: 'Active Orders', value: '12', icon: 'truck', color: '#2196F3' },
    { id: '3', title: 'Total Items', value: '45', icon: 'box-open', color: '#FFA000' },
];

const RECENT_ORDERS = [
    { id: '101', customer: 'John Doe', items: '3 items', total: '$45.00', status: 'Pending', time: '10 mins ago' },
    { id: '102', customer: 'Alice Smith', items: '1 item', total: '$12.50', status: 'Pending', time: '25 mins ago' },
    { id: '103', customer: 'Fresh Market', items: '15 items', total: '$210.00', status: 'Accepted', time: '1 hour ago' },
    { id: '104', customer: 'Emma Wilson', items: '5 items', total: '$68.00', status: 'Completed', time: '3 hours ago' },
];

export default function HomeScreen({ navigation }) {

    const renderStatCard = ({ item }) => (
        <View style={styles.statCard}>
            <View style={[styles.iconContainer, { backgroundColor: item.color + '20' }]}>
                <FontAwesome5 name={item.icon} size={20} color={item.color} />
            </View>
            <Text style={styles.statValue}>{item.value}</Text>
            <Text style={styles.statTitle}>{item.title}</Text>
        </View>
    );

    const renderOrderItem = ({ item }) => (
        <View style={styles.orderCard}>
            <View style={styles.orderHeader}>
                <View>
                    <Text style={styles.orderCustomer}>{item.customer}</Text>
                    <Text style={styles.orderId}>Order #{item.id}</Text>
                </View>
                <Text style={styles.orderTime}>{item.time}</Text>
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
                <View style={[styles.statusBadge, { backgroundColor: item.status === 'Completed' ? '#E8F5E9' : '#FFF3E0' }]}>
                    <Text style={[styles.statusText, { color: item.status === 'Completed' ? '#4CAF50' : '#FFA000' }]}>
                        {item.status}
                    </Text>
                </View>
            )}
        </View>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>Good Morning,</Text>
                    <Text style={styles.farmName}>Green Valley Farms</Text>
                </View>
                <View style={styles.headerIcons}>
                    <TouchableOpacity style={styles.iconBtn}>
                        <Ionicons name="notifications-outline" size={24} color={colors.text} />
                        <View style={styles.badge} />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Quick Stats</Text>
                </View>

                <FlatList
                    data={QUICK_STATS}
                    renderItem={renderStatCard}
                    keyExtractor={item => item.id}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.statsList}
                />

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Recent Orders</Text>
                    <TouchableOpacity>
                        <Text style={styles.seeAllText}>See All</Text>
                    </TouchableOpacity>
                </View>

                {RECENT_ORDERS.map((item) => (
                    <React.Fragment key={item.id}>
                        {renderOrderItem({ item })}
                    </React.Fragment>
                ))}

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
    greeting: {
        fontSize: 14,
        color: colors.textSecondary,
    },
    farmName: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.text,
    },
    headerIcons: {
        flexDirection: 'row',
    },
    iconBtn: {
        position: 'relative',
        padding: 5,
    },
    badge: {
        position: 'absolute',
        top: 5,
        right: 5,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: 'red',
    },
    container: {
        paddingTop: 15,
        paddingBottom: 40,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 15,
        marginTop: 10,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.text,
    },
    seeAllText: {
        fontSize: 14,
        color: colors.primary,
        fontWeight: '500',
    },
    statsList: {
        paddingHorizontal: 20,
        paddingBottom: 15,
    },
    statCard: {
        backgroundColor: '#FFFFFF',
        padding: 15,
        borderRadius: 12,
        marginRight: 15,
        width: 140,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    statValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 5,
    },
    statTitle: {
        fontSize: 12,
        color: colors.textSecondary,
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
        marginBottom: 10,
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
    }
});
