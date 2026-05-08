import React from 'react';
import LottieView from 'lottie-react-native';
import { StatusBar, StyleSheet, View } from 'react-native';
import { useAppContext } from '../../providers/AppProvider';

const Splash = () => {
    const { setSplash } = useAppContext();
    const fileSource = require('../../assets/animation/splash.json');
    return (
        <>
            <StatusBar
                backgroundColor="transparent"
                translucent={true}
                backgroundImage={fileSource}
                barStyle={'dark-content'}
            />
            <View style={styles.container}>
                <LottieView
                    key={new Date().getTime()}
                    style={styles.splash}
                    source={fileSource}
                    autoPlay={true}
                    loop={false}
                    resizeMode="cover"
                    onAnimationFinish={() => setSplash(false)}
                />
            </View>
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        margin: 0,
    },
    splash: {
        flex: 1,
        margin: 0,
    },
});

export default Splash;
