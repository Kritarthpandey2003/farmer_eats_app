import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';

export default function CustomTabBar({ state, descriptors, navigation }) {
    return (
        <View style={styles.tabBar}>
            {state.routes.map((route, index) => {
                const { options } = descriptors[route.key];
                const label =
                    options.tabBarLabel !== undefined
                        ? options.tabBarLabel
                        : options.title !== undefined
                            ? options.title
                            : route.name;

                const isFocused = state.index === index;

                const onPress = () => {
                    const event = navigation.emit({
                        type: 'tabPress',
                        target: route.key,
                        canPreventDefault: true,
                    });

                    if (!isFocused && !event.defaultPrevented) {
                        navigation.navigate(route.name);
                    }
                };

                let iconName;
                if (route.name === 'Home') iconName = 'home';
                else if (route.name === 'Orders') iconName = 'receipt';
                else if (route.name === 'Inventory') iconName = 'box';
                else if (route.name === 'Profile') iconName = 'user-alt';

                return (
                    <TouchableOpacity
                        key={index}
                        accessibilityRole="button"
                        accessibilityState={isFocused ? { selected: true } : {}}
                        accessibilityLabel={options.tabBarAccessibilityLabel}
                        testID={options.tabBarTestID}
                        onPress={onPress}
                        style={styles.tabItem}
                    >
                        <FontAwesome5
                            name={iconName}
                            size={20}
                            color={isFocused ? colors.primary : colors.textSecondary}
                        />
                        <Text style={[styles.tabLabel, isFocused && styles.tabLabelFocused]}>
                            {label}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    tabBar: {
        flexDirection: 'row',
        backgroundColor: colors.background,
        borderTopWidth: 1,
        borderColor: colors.border,
        paddingBottom: 25, // safe area padding
        paddingTop: 15,
        justifyContent: 'space-around',
    },
    tabItem: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    tabLabel: {
        fontSize: 10,
        color: colors.textSecondary,
        marginTop: 5,
        fontWeight: '500',
    },
    tabLabelFocused: {
        color: colors.primary,
        fontWeight: '700',
    }
});
