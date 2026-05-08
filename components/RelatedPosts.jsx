import React, { useCallback, useState } from 'react';
import NotFound from './NotFound';

import { Dimensions, Image, StyleSheet, Text, ToastAndroid, View } from 'react-native';
import { ActivityIndicator, TouchableRipple } from 'react-native-paper';
import { FormatDate, TimeAgo } from './FormatDate';
import { decode } from 'html-entities';

const RelatedPost = ({ post, setItem }) => {
    const [data, setData] = useState(null);

    const getData = useCallback(async () => {
        try {
            const request = await fetch(process.env.API_URL + `posts?exclude=${post.id}&tags=${post.tags.join(',')}`);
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
                setData(filteredCategories);
            } else {
                setData([]);
            }
        } catch (error) {
            ToastAndroid.show('Something went wrong', ToastAndroid.SHORT);
        }
    }, [post]);


    React.useEffect(() => {
        getData();
    }, [getData]);

    return (
        <View style={styles.container}>
            <View style={styles.heading}>
                <Text style={styles.headingText}>Related Posts</Text>
            </View>

            {!data && (
                <ActivityIndicator animating={true} color={'#03204d'} size={35} style={{ paddingVertical: 10 }} />
            )}

            {data?.length == 0 && (
                <NotFound message={'Sorry! No related post available'} style={{ paddingBottom: 10 }} />
            )}

            {data?.map((item, index) => (
                <View style={[styles.box]} key={index}
                >
                    <TouchableRipple
                        onPress={() => {
                            setItem(item);
                        }}
                        rippleColor={'#DFDFDF'}
                        style={[{ overflow: 'hidden', padding: 15, paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#DFDFDF' }]}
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
            ))}
        </View>
    );
};

export default RelatedPost;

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
    heading: {
        backgroundColor: '#03204d',
        paddingVertical: 10,
        paddingHorizontal: 15,
        marginTop: 10,
    },
    headingText: {
        color: 'white',
        padding: '10px 10px',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
