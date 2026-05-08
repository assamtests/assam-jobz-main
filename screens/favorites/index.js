import React, { useState } from 'react';

import { Dimensions, FlatList, Image, StyleSheet, Text, View } from 'react-native';
import { ActivityIndicator, TouchableRipple } from 'react-native-paper';
import { FormatDate, TimeAgo } from '../../components/FormatDate';
import { useNavigation } from '@react-navigation/native';

import EncryptedStorage from 'react-native-encrypted-storage';
import NotFound from '../../components/NotFound';

const Favorites = () => {
    const [data, setData] = useState(null);
    const navigation = useNavigation();

    const getData = async () => {
        const posts = await EncryptedStorage.getItem('favorite_posts');
        setData(JSON.parse(posts ?? []));
    };

    React.useEffect(() => {
        getData();
    }, [getData]);

    return (
        <View style={styles.container}>
            {!data && (
                <ActivityIndicator animating={true} color={'#03204d'} size={35} style={{ paddingVertical: 10 }} />
            )}

            {data?.length == 0 && (
                <NotFound message={'No favorite post available'} />
            )}

            <FlatList
                data={data}
                keyExtractor={(item, index) => index}
                showsVerticalScrollIndicator={false}
                renderItem={({ item, index }) => (
                    <View style={[styles.box]}
                    >
                        <TouchableRipple
                            onPress={() => {
                                navigation.navigate('Post', { item: item });
                            }}
                            rippleColor={'#DFDFDF'}
                            style={[{ overflow: 'hidden', padding: 15, paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#DFDFDF' }]}
                        >
                            <View style={styles.innerBox}>
                                <View>
                                    <Text numberOfLines={2} style={styles.mediumText}>{item?.title}</Text>
                                    <Text numberOfLines={1} style={styles.baseText}>
                                        <FormatDate date={item?.date} required={'time'} />, <TimeAgo date={item?.date} />
                                    </Text>
                                </View>
                                <View style={styles.iconBackground}>
                                    <Image source={{ uri: item?.thumbnail }} style={styles.icon} resizeMode="stretch" />
                                </View>
                            </View>
                        </TouchableRipple>
                    </View>
                )}
            />
        </View>
    );
};

export default Favorites;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    box: {
        overflow: 'hidden',
    },
    baseText: {
        color: '#000',
        fontSize: 12,
        width: Dimensions.get('window').width - 140,
    },
    mediumText: {
        color: '#000',
        fontSize: 14,
        fontWeight: '500',
        marginBottom: 5,
        width: Dimensions.get('window').width - 140,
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
