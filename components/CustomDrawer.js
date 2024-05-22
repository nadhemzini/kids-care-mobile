import { Image, View, Text, ImageBackground } from 'react-native'
import React, { useEffect, useState } from 'react'
import { DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../constants/ngrok';

const CustomDrawer = (props) => {
    useEffect(() => {
        const fetchData = async () => {

            AsyncStorage.getItem('parent')
                .then(userDataJson => {
                    const userData = JSON.parse(userDataJson);
                    setParent(userData);
                })
                .catch(error => {
                    console.error('Error retrieving user data:', error);
                });

        }
        fetchData(); // Call the asynchronous function
    }, []);
    const [parent, setParent] = useState();
    console.log(parent);
    return (
        <View style={{ flex: 1 }}>
            <DrawerContentScrollView {...props} contentContainerStyle={{ backgroundColor: '#fff' }}>
                <ImageBackground style={{ padding: 20 }} source={require('../assets/back-school-witch-school-supplies.jpg')}>
                    <Image style={{ height: 80, width: 80, borderRadius: 40, marginBottom: 10 }} source={

                        {
                            uri: `${api}/images/${parent?.image}`,

                        }
                    } />
                    <Text style={{ color: '#fff', fontSize: 18, fontWeight: 700 }}>{parent?.fullname}</Text>
                </ImageBackground>
                <DrawerItemList {...props} />
            </DrawerContentScrollView>
            <View style={{
                padding: 20,
                borderTopWidth: 1,
                borderTopColor: '#ccc'
            }}>
                <TouchableOpacity onPress={() => props.navigation.navigate('Login')} style={{ paddingVertical: 15 }} >
                    <View style={{ flexDirection: 'row', alignItems: "center" }}>
                        <Ionicons name='exit-outline' size={24} />
                        <Text style={{ marginLeft: 5, fontSize: 16, color: "#3c4858" }}>Log out</Text>
                    </View>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default CustomDrawer