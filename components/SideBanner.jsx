import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

const SideBanner = () => {
    return (
        <View style={styles.banner}>
            <Text style={styles.text}>{process.env.APP_NAME}.com</Text>
            <Text style={styles.textBase}>Get the latest job updates</Text>
        </View>
    );
};

export default SideBanner;

const styles = StyleSheet.create({
    banner: {
        height: 100,
        backgroundColor: '#154285',
        paddingBottom: 5,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        fontSize: 26,
        fontWeight: '700',
        color: '#fff',
        textAlign: 'center',
    },
    textBase: {
        fontSize: 15,
        fontWeight: '400',
        color: '#fff',
        textAlign: 'center',
    },
});
