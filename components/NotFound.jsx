import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

const NotFound = ({ message, type, style }) => {
    const imageUrl = type == 'search' ? require('../assets/icons/search.png') : require('../assets/icons/not-found.png');
    return (
        <View style={[styles.container, style]}>
            <Image
                source={imageUrl}
                alt="Coming Soon"
                resizeMode="contain"
                style={{ height: 125, width: 125 }}
            />
            <Text style={styles.text}>{message}</Text>
        </View>
    );
};

export default NotFound;

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
    },
    text: {
        fontSize: 15,
        color: '#000',
    },
});
