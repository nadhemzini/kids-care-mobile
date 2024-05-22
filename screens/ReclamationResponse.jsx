import React from 'react';
import { View } from 'react-native-animatable';

import { Modal, Portal, Text, Provider, Paragraph } from 'react-native-paper';
import styles from './ClaimStyle'

function ReclamationResponse(props) {
    const { onDismiss, visible, myClaim } = props;
    const containerStyle = { backgroundColor: 'white', height: 150, padding: 10, margin: 20, borderRadius: 20 };
    console.log(onDismiss);
    return (
        <Provider>
            <Portal >
                <View style={{
                    height: 200,
                    flex: 2,
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginTop: 22,
                }}>
                    <Modal
                        visible={visible}
                        onDismiss={onDismiss}
                        contentContainerStyle={containerStyle}>

                        <View style={{ flexDirection: 'row' }}>
                            <Text style={{ fontSize: 25, marginRight: 5, fontWeight: 400 }}>Statut :</Text>
                            {myClaim?.item?.statue === 0 && (
                                <Text style={styles.statueEnCour}>En-cours</Text>
                            )}
                            {myClaim?.item?.statue === 1 && (
                                <Text style={styles.statueResolue}>Résolue</Text>
                            )}
                            {myClaim?.item?.statue === null && (
                                <Text style={styles.statueOuvert}>Ouvert</Text>
                            )}
                        </View>
                        <View>
                            <Text
                                style={{
                                    fontSize: 25,
                                    marginTop: 5,
                                    marginRight: 5,
                                    marginBottom: 10,
                                    fontWeight: 400
                                }}>
                                Réponse :
                            </Text>
                            {myClaim?.item?.response === null ?
                                <Paragraph style={styles.paragraph}>
                                    Pas de réponse
                                </Paragraph> :
                                <Paragraph style={styles.paragraph}>
                                    {myClaim?.item?.response}
                                </Paragraph>}
                        </View>
                    </Modal>
                </View>
            </Portal>
        </Provider>
    );
};
export default ReclamationResponse;