import { View } from 'react-native';
import React from 'react';
import PostList from '../../components/PostList';

const CategoryPosts = ({ route, navigation }) => {
    const { item } = route.params;
    React.useLayoutEffect(() => {
        navigation.setOptions({
            headerTitle: item?.label,
        });
    }, [navigation]);

    return (
        <View style={{ flex: 1 }}>
            <PostList category_id={item?.id} />
        </View>
    );
};

export default CategoryPosts;
