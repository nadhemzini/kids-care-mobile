import React from 'react'
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Welcome from '../screens/Welcome';
import Login from '../screens/Login';

import Home from '../screens/Home';
import AppStack from './AppStack';
import Claim from '../screens/Claim';
import PdfViewerScreen from '../screens/PdfViewerScreen';



const Stack = createNativeStackNavigator();


export default function AppNavigation() {
    return (

        <Stack.Navigator initialRouteName='Welcome' >
            <Stack.Screen name="AppStack" options={{ headerShown: false }} component={AppStack} />
            <Stack.Screen name="Login" options={{ headerShown: false }} component={Login} />
            <Stack.Screen name="Welcome" options={{ headerShown: false }} component={Welcome} />
            <Stack.Screen name="PdfViewerScreen" options={{ headerShown: false }} component={PdfViewerScreen} />

            <Stack.Screen
                name="Claim"
                component={Claim}
                options={{ headerShown: false }}
            />

        </Stack.Navigator>

    )
}