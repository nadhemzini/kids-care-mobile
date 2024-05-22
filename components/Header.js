import React from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { Icon } from 'react-native-elements';
import COLORS from '../constants/colors';
import { Ionicons } from '@expo/vector-icons';

function Header({ name, handelIcon, iconName }) {
    return (
        <View style={styles.header}>
            <StatusBar backgroundColor='#696cff'></StatusBar>
            <View style={{ marginLeft: 10 }} >
                <Icon
                    name={iconName}
                    type="ionicon"
                    color="#fff"
                    onPress={handelIcon}
                />
            </View>
            <Text style={styles.text}> {name} </Text>
        </View>
    );
}
const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        backgroundColor: COLORS.primary,
        height: 55,
        alignItems: 'center',
    },
    text: {
        fontSize: 20,
        color: '#ffffff',
        fontWeight: 'bold',
        marginRight: 10
    },
});
export default Header;