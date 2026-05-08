
import React from 'react';
import PostList from '../../components/PostList';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { StatusBar, StyleSheet } from 'react-native';

import { InterstitialAd, AdEventType, TestIds } from 'react-native-google-mobile-ads';

const adUnitId = __DEV__ ? TestIds.INTERSTITIAL : process.env.ADMOB_INTERSTITIAL_AD_ID;
const interstitial = InterstitialAd.createForAdRequest(adUnitId);
const Tab = createMaterialTopTabNavigator();

const Main = () => {
    const [adLoaded, setAdLoaded] = React.useState(false);

    React.useEffect(() => {
        const unsubscribe = interstitial.addAdEventListener(AdEventType.LOADED, () => {
            setAdLoaded(true);
        });
        interstitial.load();
        return unsubscribe;
    }, []);

    return (
        <>
            <StatusBar backgroundColor={'#03204d'} />
            <Tab.Navigator style={styles.container} screenOptions={{
                tabBarLabelStyle: { fontSize: 12, textAlign: 'center', fontWeight: '500', color: '#fff' },
                tabBarScrollEnabled: true,
                tabBarItemStyle: { margin: 'auto', width: 130 },
                tabBarIndicatorStyle: { backgroundColor: '#fff', height: 2, flexDirection: 'row', justifyContent: 'center' },
                tabBarContentContainerStyle: { minWidth: '100%', flexDirection: 'row' },
            }}>
                <Tab.Screen name="Latest Updates" component={PostList} initialParams={{ category: 'latest-updates' }} listeners={() => ({
                    blur: () => {
                        adLoaded && interstitial.show(); setAdLoaded(false);
                    },
                })} />
                <Tab.Screen name="Admit Cards" component={PostList} initialParams={{ category: '208' }} listeners={() => ({
                    blur: () => {
                        adLoaded && interstitial.show(); setAdLoaded(false);
                    },
                })} />
                <Tab.Screen name="Exam Results" component={PostList} initialParams={{ category: '207' }} listeners={() => ({
                    blur: () => {
                        adLoaded && interstitial.show(); setAdLoaded(false);
                    },
                })} />
            </Tab.Navigator>
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#03204d',
    },
});

export default Main;
