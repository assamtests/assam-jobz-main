import { StyleSheet, View } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { TouchableRipple } from 'react-native-paper';

const HeaderIcon = ({ icon, size, style, onPress }) => {
    return (
        <View style={[styles.parent, style]} >
            <TouchableRipple style={styles.inner} onPress={onPress} rippleColor={'#e0e8fa40'}>
                <Icon size={size ?? 25} name={icon} color={'#fff'} />
            </TouchableRipple>
        </View>
    );
};

export default HeaderIcon;

const styles = StyleSheet.create({
    parent: {
        borderRadius: 100,
        overflow: 'hidden',
        marginHorizontal: 0,
    },
    inner: {
        padding: 10,
    },
});
