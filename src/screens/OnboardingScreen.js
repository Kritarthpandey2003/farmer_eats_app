import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import Button from '../components/Button';

const { width, height } = Dimensions.get('window');

const SLIDES = [
    {
        id: '1',
        title: 'Quality',
        description: 'Sell your farm fresh products directly to consumers, cutting out the middleman and reducing emissions of the global supply chain.',
        color: colors.success, // Green
        // Ensure you have quality.png in your assets folder!
        image: require('../../assets/quality.png'),
    },
    {
        id: '2',
        title: 'Convenient',
        description: 'Our team of delivery drivers will make sure your orders are picked up on time and promptly delivered to your customers.',
        color: colors.primary, // Orange
        // Ensure you have convenient.png in your assets folder!
        image: require('../../assets/convenient.png'),
    },
    {
        id: '3',
        title: 'Local',
        description: 'We love the earth and know you do too! Join us in reducing our local carbon footprint one order at a time.',
        color: colors.tertiary, // Yellow
        // Ensure you have local.png in your assets folder!
        image: require('../../assets/local.png'),
    },
];

export default function OnboardingScreen({ navigation }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const flatListRef = useRef(null);

    const onViewableItemsChanged = useRef(({ viewableItems }) => {
        if (viewableItems && viewableItems.length > 0) {
            setCurrentIndex(viewableItems[0].index);
        }
    }).current;

    const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

    const renderItem = ({ item }) => {
        return (
            <View style={[styles.slide, { width }]}>
                <View style={[styles.illustrationContainer, { backgroundColor: item.color }]}>
                    {/* The image component will perfectly render your Figma exports */}
                    <Image source={item.image} style={styles.image} resizeMode="cover" />
                </View>
                <View style={styles.contentContainer}>
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.description}>{item.description}</Text>
                </View>
            </View>
        );
    };

    const currentColor = SLIDES[currentIndex]?.color || colors.primary;

    return (
        <View style={styles.container}>
            <FlatList
                ref={flatListRef}
                data={SLIDES}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                bounces={false}
                onViewableItemsChanged={onViewableItemsChanged}
                viewabilityConfig={viewConfig}
            />

            <View style={styles.bottomContainer}>
                {/* Pagination Dots */}
                <View style={styles.paginationContainer}>
                    {SLIDES.map((_, index) => (
                        <View
                            key={index}
                            style={[
                                styles.dot,
                                { backgroundColor: index === currentIndex ? colors.text : colors.border },
                                index === currentIndex ? styles.activeDot : null
                            ]}
                        />
                    ))}
                </View>

                <Button
                    title="Join the movement!"
                    onPress={() => navigation.navigate('SignupWelcome')}
                    style={styles.joinButton}
                    color={currentColor}
                />

                <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.loginLink}>
                    <Text style={styles.loginText}>Login</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    slide: {
        flex: 1,
    },
    illustrationContainer: {
        height: height * 0.55,
        width: '100%',
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    contentContainer: {
        flex: 1,
        backgroundColor: colors.background,
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        marginTop: -40,
        paddingHorizontal: 40,
        paddingTop: 50,
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: colors.text,
        marginBottom: 20,
        textAlign: 'center',
    },
    description: {
        fontSize: 14,
        color: colors.text,
        textAlign: 'center',
        lineHeight: 22,
    },
    bottomContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: 30,
        paddingBottom: 40,
        backgroundColor: colors.background,
    },
    paginationContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 40,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginHorizontal: 4,
    },
    activeDot: {
        width: 20,
    },
    joinButton: {
        marginBottom: 20,
    },
    loginLink: {
        alignItems: 'center',
        paddingVertical: 10,
    },
    loginText: {
        fontSize: 15,
        color: colors.text,
        fontWeight: '500',
        textDecorationLine: 'underline',
    }
});
