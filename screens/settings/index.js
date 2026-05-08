import React from 'react';
import AndroidOpenSettings from 'react-native-android-open-settings';

import { FlatList, StyleSheet, ScrollView, Text, View, Linking, Share } from 'react-native';
import { Button, TouchableRipple } from 'react-native-paper';
import { Dialog, Portal } from 'react-native-paper';

const Settings = ({ navigation }) => {
    const [dialog, setDialog] = React.useState({ open: false, content: null });

    const options = [
        {
            title: 'General',
            items: [
                {
                    label: 'Notifications',
                    description: 'Manage notification settings',
                    onPress: () => { AndroidOpenSettings.appNotificationSettings(); },
                },
                {
                    label: 'About',
                    description: 'Read about the application',
                    onPress: () => setDialog({ open: true, content: { title: 'About', body: 'Welcome to AssamJobz Mobile App, your most reliable app for discovering job opportunities in Assam and the North Eastern states of India. Get real-time updates on the latest job listings in the state & central government, educational institutions, public sector, and private companies. \n\nStay updated with the latest job news and educational news with AssamJobz Mobile App.' } }),
                },
                {
                    label: 'Contact Us',
                    description: 'Write us at admin@assamjobz.com',
                    onPress: () => { Linking.openURL('mailto:admin@assamjobz.com'); },
                },
                {
                    label: 'Rate this App',
                    description: 'Share your thought about the application',
                    onPress: () => { Linking.openURL('market://details?id=com.mitsuo.assamjobz'); },
                },
                {
                    label: 'Share App',
                    description: 'Share this app with your friends',
                    onPress: () => {
                        Share.share({
                            message: 'Stay updated with the latest job news and educational news with AssamJobz Mobile App! \nApp Link: https://play.google.com/store/apps/details?id=com.mitsuo.assamjobz',
                        });
                    },
                },
            ],
        },
        {
            title: 'Others',
            items: [
                {
                    label: 'Privacy Policy',
                    description: 'Read our privacy policy',
                    onPress: () => { Linking.openURL('https://assamjobz.com/app-privacy-policy'); },
                },
                {
                    label: 'Terms & Conditions',
                    description: 'Read our terms & conditions',
                    onPress: () => { Linking.openURL('https://assamjobz.com/terms-conditions'); },
                },
                {
                    label: 'Visit Website',
                    description: 'Checkout our website',
                    onPress: () => { Linking.openURL('https://assamjobz.com'); },
                },
            ],
        },
    ];

    return (
        <View style={{ flex: 1 }}>
            <Portal>
                <Dialog visible={dialog.open} onDismiss={() => setDialog({ open: false })}>
                    <Dialog.Title>{dialog?.content?.title}</Dialog.Title>
                    <Dialog.ScrollArea>
                        <ScrollView contentContainerStyle={{ paddingVertical: 10 }}>
                            <Text style={{ fontSize: 15 }}>{dialog?.content?.body}</Text>
                        </ScrollView>
                    </Dialog.ScrollArea>
                    <Dialog.Actions>
                        <Button onPress={() => setDialog({ open: false })}>Ok</Button>
                    </Dialog.Actions>
                </Dialog>
            </Portal>
            <FlatList
                data={options}
                keyExtractor={(item, index) => index}
                showsVerticalScrollIndicator={false}
                renderItem={({ item, index }) => (
                    <View style={[styles.box]}>
                        <Text numberOfLines={2} style={[styles.mediumText, { fontWeight: '500', paddingLeft: 15, paddingVertical: 5 }]}>{item?.title}</Text>
                        {item.items.map((menu, menuIndex) => {
                            return (
                                <TouchableRipple
                                    onPress={menu.onPress}
                                    rippleColor={'#DFDFDF'}
                                    key={menuIndex}
                                    style={[{ overflow: 'hidden', padding: 15, paddingVertical: 15, borderBottomWidth: 0.5, borderTopWidth: 0.5, borderColor: '#DFDFDF' }]}
                                >
                                    <View style={styles.innerBox}>
                                        <View>
                                            <Text numberOfLines={2} style={styles.mediumText}>{menu?.label}</Text>
                                            <Text numberOfLines={1} style={styles.baseText}>
                                                {menu?.description}
                                            </Text>
                                        </View>
                                    </View>
                                </TouchableRipple>
                            );
                        })}
                        {index == options.length - 1 &&
                            <Text style={[{
                                color: '#000',
                                fontSize: 12,
                                textAlign: 'center',
                                marginVertical: 10,
                            }]}>
                                App Version: {process.env.APP_VERSION} | Made with ❤️ in India
                            </Text>
                        }
                    </View>
                )}
            />
        </View>
    );
};

export default Settings;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    box: {
        overflow: 'hidden',
    },
    baseText: {
        color: '#000',
        fontSize: 13,
    },
    mediumText: {
        color: '#000',
        fontSize: 16,
        fontWeight: '300',
    },
    innerBox: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        flexWrap: 'nowrap',
        gap: 10,
    },
    iconBackground: {
        backgroundColor: '#4d4d4d',
        borderRadius: 5,
    },
    icon: {
        width: 100,
        height: 60,
        borderRadius: 5,
    },
});
