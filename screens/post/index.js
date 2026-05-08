/* eslint-disable react/no-unstable-nested-components */
import React, { useState } from 'react';
import RenderHtml from 'react-native-render-html';
import IframeRenderer, { iframeModel } from '@native-html/iframe-plugin';
import WebView from 'react-native-webview';
import HeaderIcon from '../../components/HeaderIcon';
import RelatedPost from '../../components/RelatedPosts';
import EncryptedStorage from 'react-native-encrypted-storage';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';

import { Image, Linking, ScrollView, Share, StyleSheet, Text, ToastAndroid, View, useWindowDimensions } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { FormatDate, TimeAgo } from '../../components/FormatDate';
import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';
import { decode } from 'html-entities';

const PostView = ({ route, navigation }) => {
    const adUnitId = __DEV__ ? TestIds.ADAPTIVE_BANNER : process.env.ADMOB_BANNER_AD_ID;

    const { width } = useWindowDimensions();
    const [post, setPost] = useState(null);
    const [isFavorite, setIsFavorite] = useState(false);
    const [hideAd, setHideAd] = useState(false);
    const [item, setItem] = useState(route.params.item);

    const getData = async () => {
        const request = await fetch(process.env.API_URL + 'posts/' + (typeof item === 'object' ? item.id : item));
        const response = await request.json();

        if (typeof item != 'object') {
            setItem({
                id: response.id,
                date: response.date,
                slug: response.slug,
                status: response.status,
                type: response.type,
                link: response.link,
                categories: response.categories,
                tags: response.tags,
                title: decode(response.title.rendered),
                thumbnail: response?.yoast_head_json.og_image[0]?.url.replace('http', 'https') ?? 'https://assamjobz.com/wp-content/uploads/2022/06/AssamJobz.Com-2-768x432.jpg',
            });
        }
        setPost(response.content.rendered);
    };

    const handleFavorite = async () => {
        try {
            const existingPosts = await EncryptedStorage.getItem('favorite_posts');
            const existingPostsArray = existingPosts ? JSON.parse(existingPosts) : [];
            const isDuplicate = existingPostsArray.some((current) => current.id === item.id);

            ReactNativeHapticFeedback.trigger('notificationSuccess', {
                enableVibrateFallback: true,
                ignoreAndroidSystemSettings: true,
            });

            if (isDuplicate) {
                const updatedPostsArray = existingPostsArray.filter(current => current.id !== item.id);
                await EncryptedStorage.setItem(
                    'favorite_posts',
                    JSON.stringify(updatedPostsArray)
                );
                setIsFavorite(false);
                ToastAndroid.show('Removed from favorites', ToastAndroid.SHORT);
            } else {
                existingPostsArray.push(item);
                await EncryptedStorage.setItem(
                    'favorite_posts',
                    JSON.stringify(existingPostsArray)
                );
                setIsFavorite(true);
                ToastAndroid.show('Added to favorites', ToastAndroid.SHORT);
            }
        } catch (error) {
            ToastAndroid.show('Error adding to favorite', ToastAndroid.SHORT);
        }
    };

    const checkFavorite = async () => {
        const existingPosts = await EncryptedStorage.getItem('favorite_posts');
        const existingPostsArray = existingPosts ? JSON.parse(existingPosts) : [];
        const isExist = existingPostsArray.some((current) => current.id === item.id);
        setIsFavorite(isExist ? true : false);
    };

    React.useEffect(() => {
        setPost(null);
        getData();
        checkFavorite();
    }, [item]);

    const renderers = {
        iframe: IframeRenderer,
    };

    const customHTMLElementModels = {
        iframe: iframeModel,
    };

    const tagsStyles = {
        body: {
            whiteSpace: 'normal',
            color: 'black',
        },
        table: {
            borderColor: 'gray',
            borderWidth: 0.5,
            marginBottom: 10,
        },
        figure: {
            margin: 0,
        },
        th: {
            borderColor: 'gray',
            borderWidth: 0.5,
            padding: '5px 10px',
            backgroundColor: '#f2f2f2',
        },
        td: {
            borderColor: 'gray',
            borderWidth: 0.5,
            padding: '5px 10px',
        },
        iframe: {
            maxWidth: '100%',
            margin: '10px 0',
        },
        h2: {
            backgroundColor: '#03204d',
            color: 'white',
            padding: '10px 10px',
            fontSize: 18,
        },
        h4: {
            backgroundColor: '#1653b1',
            color: 'white',
            padding: '10px 10px',
            fontSize: 16,
            maxWidth: 'auto',
            margin: 0,
        },
        h5: {
            fontSize: 16,
        },
        h6: {
            fontSize: 18,
            margin: 0,
        },
    };

    const classesStyles = {
        'schema-faq-question': {
            backgroundColor: '#f2f2f2',
            color: 'black',
            padding: '10px 10px',
            fontSize: 15,
        },
        'schema-faq-answer': {
            color: 'black',
            fontSize: 15,
            padding: '5px 0 10px 10px',
            margin: 0,
            borderColor: '#f2f2f2',
            borderLeftWidth: 1,
            borderRightWidth: 1,
        },
        'has-text-align-center': {
            textAlign: 'center',
        },
        'has-text-color': {
            color: 'white',
            padding: '10px 10px',
        },
    };

    React.useLayoutEffect(() => {
        navigation.setOptions({
            headerTitle: item?.title,
            headerRight: () => (
                <View style={{ flexDirection: 'row', gap: -5 }}>
                    <HeaderIcon icon={isFavorite ? 'favorite' : 'favorite-outline'} size={20} onPress={handleFavorite} />
                    <HeaderIcon icon={'share'} size={20} onPress={() => {
                        Share.share({
                            message: `${item?.title}\n\nRead More at: ${item?.link}`,
                        });
                    }} />
                    <HeaderIcon icon={'open-in-new'} size={20} onPress={() => { Linking.openURL(item?.link); }} />
                </View>
            ),
        });
    }, [navigation, item, isFavorite]);

    return (
        <>
            <ScrollView>
                {item?.thumbnail && <Image source={{ uri: item.thumbnail }} style={{ width: '100%', height: 220 }} resizeMode="stretch" />}
                <View style={{ paddingHorizontal: 10 }}>
                    <Text style={styles.title}>{item?.title}</Text>
                    {item?.date && <Text style={styles.subtitle}>Updated: <FormatDate date={item?.date} required={'time'} />, <TimeAgo date={item?.date} /></Text>}
                    {!post ? (
                        <ActivityIndicator animating={true} color={'#03204d'} size={30} style={{ paddingVertical: 10 }} />
                    ) : (
                        <RenderHtml
                            renderers={renderers}
                            WebView={WebView}
                            contentWidth={width}
                            source={{ html: post }}
                            enableExperimentalMarginCollapsing={true}
                            tagsStyles={tagsStyles}
                            classesStyles={classesStyles}
                            customHTMLElementModels={customHTMLElementModels}
                            renderersProps={{
                                img: {
                                    enableExperimentalPercentWidth: true,
                                },
                            }}
                        />
                    )}
                </View>
                {post && <RelatedPost post={item} setItem={setItem} />}
            </ScrollView>
            {!hideAd && <BannerAd
                unitId={adUnitId}
                size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
                onAdFailedToLoad={() => setHideAd(true)}
            />}
        </>
    );
};

export default PostView;

const styles = StyleSheet.create({
    title: {
        letterSpacing: -0.5,
        color: '#000',
        fontSize: 21,
        fontWeight: '500',
        marginVertical: 5,
    },
    subtitle: {
        color: '#000',
        fontSize: 14,
    },
});
