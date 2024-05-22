import React from 'react'

import Home from '../screens/Home';
import Profile from '../screens/Profile';
import Eleve from '../screens/Eleve';
import Evenement from '../screens/Evenement';
import Message from '../screens/Message';
import Reclamation from '../screens/Reclamation';
import Homeworks from '../screens/Homeworks';
import { createDrawerNavigator } from '@react-navigation/drawer';
import CustomDrawer from '../components/CustomDrawer';
import { Colors } from 'react-native/Libraries/NewAppScreen';
import COLORS from '../constants/colors';
import { Ionicons } from '@expo/vector-icons';

const Drawer = createDrawerNavigator();



export default function AppStack() {
    return (

        <Drawer.Navigator drawerContent={props => <CustomDrawer {...props} />} screenOptions={{
            headerShown: false,
            drawerActiveBackgroundColor: '#aa18ea',
            drawerActiveTintColor: '#fff',
            drawerLabelStyle: {
                marginLeft: -25,
                fontWeight: 400,
                fontSize: 15
            }
        }} >
            <Drawer.Screen
                name="Home"
                component={Home}
                options={{
                    drawerIcon: () => (
                        <Ionicons name="home-outline" size={22} color='#000' />
                    )

                }}
            />
            <Drawer.Screen name="Profile" component={Profile}
                options={{
                    drawerIcon: () => (
                        <Ionicons name="person-outline" size={22} color='#000' />
                    )
                }} />
            <Drawer.Screen name="Evenement" component={Evenement}
                options={{
                    drawerIcon: () => (
                        <Ionicons name="sparkles-outline" size={22} color='#000' />
                    )
                }} />
            <Drawer.Screen name="Message" component={Message}
                options={{
                    drawerIcon: () => (
                        <Ionicons name="chatbox-outline" size={22} color='#000' />
                    )
                }} />
            <Drawer.Screen name="Reclamation" component={Reclamation}
                options={{
                    drawerIcon: () => (
                        <Ionicons name="settings-outline" size={22} color='#000' />
                    )
                }}
            />
            <Drawer.Screen name="Homeworks" component={Homeworks}
                options={{
                    drawerIcon: () => (
                        <Ionicons name="attach-outline" size={22} color='#000' />
                    )
                }}
            />
            <Drawer.Screen name="Eleve" component={Eleve}
                options={{
                    drawerIcon: () => (
                        <Ionicons name="people-circle-outline" size={22} color='#000'></Ionicons>
                    )
                }}
            />
        </Drawer.Navigator>
    )
}