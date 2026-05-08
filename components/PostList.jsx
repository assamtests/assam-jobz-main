/* eslint-disable react/no-unstable-nested-components */
import React, { useCallback, useState } from 'react';
import NotFound from './NotFound';

import { Dimensions, FlatList, Image, ImageBackground, RefreshControl, StyleSheet, Text, ToastAndroid, TouchableOpacity, View } from 'react-native';
import { useAppContext } from '../providers/AppProvider';
import { ActivityIndicator, TouchableRipple } from 'react-native-paper';
import { FormatDate, TimeAgo } from './FormatDate';
import { decode } from 'html-entities';
import { useNavigation } from '@react-navigation/native';

const PostList = ({ route, category_id }) => {
    const category = route?.params?.category ?? category_id;
    const [data, setData] = useState(null);
    const [page, setPage] = useState(1);
    const [loadingMore, setLoadingMore] = useState(false);
    const [reachedEnd, setReachedEnd] = useState(false);
    const { refreshing, setRefreshing } = useAppContext();
    const navigation = useNavigation();

    const getData = useCallback(async (pageToFetch) => {
        try {
            const request = await fetch(process.env.API_URL + (category == 'latest-updates' ? 'posts?' : `posts?categories=${category}&`) + `page=${pageToFetch}`);
            const response = await request.json();
            if (response.length > 0) {
                const promises = response.map(async item => {
                    const thumbnailRequest = await fetch(process.env.API_URL + `media/${item.featured_media}`);
                    const thumbnailResponse = await thumbnailRequest.json();
                    return {
                        id: item.id,
                        date: item.date,
                        slug: item.slug,
                        status: item.status,
                        type: item.type,
                        link: item.link,
                        categories: item.categories,
                        tags: item.tags,
                        title: decode(item.title.rendered),
                        thumbnail: thumbnailResponse?.media_details?.sizes?.medium_large?.source_url ?? 'https://assamjobz.com/wp-content/uploads/2022/06/AssamJobz.Com-2-768x432.jpg',
                    };
                });
                const filteredCategories = await Promise.all(promises);
                setData(prevData => (pageToFetch === 1 ? filteredCategories : [...prevData, ...filteredCategories]));
            } else {
                setReachedEnd(true);
            }
        } catch (error) {
            ToastAndroid.show('Something went wrong', ToastAndroid.SHORT);
        } finally {
            setLoadingMore(false);
        }
    }, [category]);

    const handleRefresh = async () => {
        setRefreshing(true);
        setPage(1);
        await getData(1);
        setRefreshing(false);
    };

    React.useEffect(() => {
        getData(1);
    }, [getData]);

    return (
        <View style={styles.container}>
            {!data && (
                <ActivityIndicator animating={true} color={'#03204d'} size={35} style={{ paddingVertical: 10 }} />
            )}

            {data?.length == 0 && (
                <NotFound message={'Sorry! No post available'} />
            )}

            <FlatList
                data={data}
                keyExtractor={(item, index) => index}
                showsVerticalScrollIndicator={false}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
                onEndReached={() => {
                    if (!loadingMore) {
                        setLoadingMore(true);
                        setPage(prevPage => prevPage + 1);
                        getData(page + 1);
                    }
                }}
                onEndReachedThreshold={0.1}
                ListHeaderComponent={() => data?.length > 0 && <TouchableOpacity activeOpacity={0.8} onPress={() => { navigation.navigate('Post', { item: data[0] }); }}>
                    <ImageBackground source={{ uri: data[0]?.thumbnail }} style={{ width: '100%', height: 220 }} resizeMode="stretch">
                        <View style={{ opacity: 0.7, backgroundColor: '#000', width: '100%', height: '100%', justifyContent: 'flex-end', padding: 20 }}>
                            <Text numberOfLines={2} style={{ color: 'white', fontSize: 18, fontWeight: '500' }}>{data[0]?.title}</Text>
                            <Text numberOfLines={1} style={[styles.baseText, { color: 'white' }]}>
                                <FormatDate date={data[0]?.date} required={'time'} />, <TimeAgo date={data[0]?.date} />
                            </Text>
                        </View>
                    </ImageBackground>
                </TouchableOpacity>}
                ListFooterComponent={() => (loadingMore && !reachedEnd) && <ActivityIndicator animating={true} color={'#03204d'} size={30} style={{ paddingVertical: 10 }} />}
                renderItem={({ item, index }) => (
                    <View style={[styles.box]}
                    >
                        <TouchableRipple
                            onPress={() => {
                                navigation.navigate('Post', { item: item });
                            }}
                            rippleColor={'#DFDFDF'}
                            style={[{ overflow: 'hidden', padding: 15, paddingVertical: 25, borderBottomWidth: 1, borderBottomColor: '#DFDFDF' }]}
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

export default PostList;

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
