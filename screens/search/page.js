
import React from 'react';
import NotFound from '../../components/NotFound';
import { Dimensions, FlatList, Image, StyleSheet, Text, View } from 'react-native';
import { ActivityIndicator, TextInput, TouchableRipple } from 'react-native-paper';
import { FormatDate, TimeAgo } from '../../components/FormatDate';
import { decode } from 'html-entities';

const Search = ({ navigation }) => {
    const [searchQuery, setSearchQuery] = React.useState('');
    const [isSearching, setIsSearching] = React.useState(false);
    const [data, setData] = React.useState(null);

    const handleSearch = async () => {
        setIsSearching(true);
        const request = await fetch(process.env.API_URL + 'posts?search=' + searchQuery);
        const response = await request.json();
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
        setIsSearching(false);
    };

    return (
        <>
            <View style={{ paddingHorizontal: 10, paddingTop: 10, paddingBottom: 15, backgroundColor: '#03204d' }}>
                <TextInput
                    mode="outlined"
                    placeholder="Search anything"
                    style={{ backgroundColor: '#fff', borderRadius: 10, paddingVertical: 0, fontSize: 17 }}
                    textColor="#000"
                    onChangeText={setSearchQuery}
                    outlineStyle={{ borderColor: 'skyblue', borderRadius: 10 }}
                    placeholderTextColor={'#000'}
                    cursorColor="gray"
                    onSubmitEditing={handleSearch}
                    value={searchQuery}
                    right={<TextInput.Icon icon="magnify" color={'#03204d'} size={30} onPress={handleSearch} />}
                />
            </View>
            <View style={styles.container}>
                {(!isSearching && !data) && (
                    <NotFound type={'search'} style={{ marginTop: 30 }} />
                )}

                {isSearching && (
                    <ActivityIndicator animating={true} color={'#03204d'} size={35} style={{ paddingVertical: 10 }} />
                )}

                {data?.length == 0 && (
                    <NotFound message={'Sorry! No post available'} />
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
        </>
    );
};

export default Search;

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

