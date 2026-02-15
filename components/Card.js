import * as React from 'react';
import { SafeAreaView, ScrollView, Dimensions, Text } from 'react-native';
import { Card } from 'react-native-paper';
import COLORS from '../constants/colors';
import api from '../constants/ngrok';

const App = (props) => {
    const deviceWidth = Math.round(Dimensions.get('window').width)

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <ScrollView contentContainerStyle={{ alignItems: 'center' }}>
                <Card key={props.id} style={{ width: deviceWidth - 50, margin: 20, borderRadius: 10 }}>
                    {props.Image &&
                        <Card.Cover
                            source={{
                                uri: `${api}/images/${props.Image}`,
                            }}
                            style={{ borderTopLeftRadius: 10, borderTopRightRadius: 10 }}
                        />
                    }
                    <Card.Title
                        title={props.title}
                        titleStyle={{ color: COLORS.black, fontWeight: 'bold' }}
                    />
                    <Card.Content>
                        <Text style={{ color: COLORS.darkGray }}>{props.description}</Text>
                        {props.start &&
                            <Text style={{
                                marginTop: 10,
                                fontWeight: 'bold',
                                fontSize: 16,
                                color: COLORS.black
                            }}> Debut: {props.start}</Text>
                        }
                        {props.end &&
                            <Text style={{
                                marginTop: 10,
                                fontWeight: 'bold',
                                fontSize: 16,
                                color: COLORS.black
                            }}> Fin: {props.end}</Text>
                        }
                    </Card.Content>
                </Card>
            </ScrollView>
        </SafeAreaView>
    );
};

export default App;