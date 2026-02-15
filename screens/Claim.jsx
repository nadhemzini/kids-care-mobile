import React, { useState } from 'react';
import {
    View,
    ActivityIndicator,
    Text,
    StyleSheet,
    Keyboard,
    TouchableWithoutFeedback,
    Alert
} from 'react-native';
import { useFormik } from 'formik';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SweetAlert from 'react-native-sweet-alert';

import * as Yup from 'yup';
import { Button, TextInput } from 'react-native-paper';
import Header from '../components/Header';
import LinearGardiant from '../components/LinearGardiant';
import FlatButton from '../components/FlatButton';
import { addClaim } from "../api/api";

const DismissKeyboard = ({ children }) => (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        {children}
    </TouchableWithoutFeedback>
)


const ClaimSchema = Yup.object().shape({
    title: Yup.string()
        .required('ce champ est oblogatoire'),
    description: Yup.string()
        .required('ce champ est oblogatoire'),
});
function Claim({ navigation }) {
    const [isLoding, setIsLoding] = useState(false);
    const { handleChange, handleSubmit, handleBlur, values, errors, touched } =
        useFormik({
            validationSchema: ClaimSchema,
            initialValues: { title: '', description: '', parent_id: '' },
            onSubmit: async (values, onSubmitProps) => {
                setIsLoding(true);
                try {
                    const token = await AsyncStorage.getItem('token');
                    const parent = await AsyncStorage.getItem('parent');
                    const parenId = JSON.parse(parent).id;
                    values.parent_id = parenId
                    console.log(parenId);
                    addClaim(values, token)
                        .then(response => {
                            console.log(response.status);
                            if (response.status === 200) {
                                Alert.alert(
                                    'Reclamation ajouter',
                                    '100',
                                    [
                                        {
                                            text: 'Cancel',
                                            onPress: () => Alert.alert('ajouter un autre reclamation'),
                                            style: 'cancel',
                                        },
                                    ],
                                    {
                                        cancelable: true,
                                        onDismiss: () =>
                                            Alert.alert(
                                                'This alert was dismissed by tapping outside of the alert dialog.',
                                            ),
                                    },
                                );
                                setIsLoding(false);
                                onSubmitProps.resetForm();
                            }
                        })
                        .catch(error => {
                            setIsLoding(false);
                            console.log(error);
                        });
                } catch (error) {
                    console.log(error);
                }
            }
        })
    return (
        <DismissKeyboard>
            <View style={{ flex: 1, backgroundColor: '#d3d3d3' }}>
                <View>
                    <Header
                        name={'Réclamations'}
                        backgroundColor={'#a03dcd'}
                        iconName={'arrow-back'}
                        handelIcon={() => { navigation.goBack() }}></Header>
                </View>
                <View>
                    <View>
                        <View style={styles.textAreaContainer}>
                            <TextInput
                                placeholder="Titre de réclamation"
                                onChangeText={handleChange('title')}
                                value={values.title}
                                onBlur={handleBlur('title')}
                            />
                            {(touched.title && errors.title) && <Text style={{ color: 'red', fontSize: 10 }}>{errors.title}</Text>}
                        </View>
                    </View>
                    <View style={styles.textAreaContainer}>
                        <TextInput
                            placeholder="Votre réclamation"
                            numberOfLines={15}
                            multiline={true}
                            onChangeText={handleChange('description')}
                            value={values.description}
                            onBlur={handleBlur('description')}
                        />
                        {(touched.description && errors.description) && <Text style={{ color: 'red', fontSize: 10 }}>{errors.description}</Text>}
                    </View>
                    {isLoding ? (
                        <View style={{ marginTop: 80 }}>
                            <ActivityIndicator size="large" color="#45c3f7" />
                        </View>
                    ) : (
                        <View style={styles.button}>
                            <FlatButton onpress={handleSubmit} text='sauvgarder' />
                        </View>
                    )}
                </View>
            </View>
        </DismissKeyboard>
    );
}
const styles = StyleSheet.create({
    textAreaContainer: {

        padding: 5,
        marginLeft: 20,
        marginRight: 20,
        marginTop: 30,
    },
    textArea: {
        borderWidth: 1,
        backgroundColor: '#fff',
        borderRadius: 22,
        fontSize: 15,
    },
    button: {

        marginTop: 30,
        marginLeft: 25,
        paddingRight: 25
    },
    signIn: {
        width: '100%',
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        marginTop: 50,
    },
    text_title: {
        color: '#05375a',
        fontSize: 18,
    },
    action: {
        flexDirection: 'row',
        marginTop: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#f2f2f2',
        paddingBottom: 5,
    },
    errorText: {
        color: 'red',
        marginBottom: 10,
    },
});
export default Claim;