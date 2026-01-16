import { Octicons } from '@expo/vector-icons';
import React from 'react';
import { Image, Platform, StyleSheet, Text, View } from 'react-native';

function UserHead() {

    const styles = StyleSheet.create({
        container: {
            backgroundColor: '#303642',
            paddingTop: Platform.OS === 'ios' ? 50 : 25,
            paddingHorizontal: 16,
            paddingBottom: 20,
            borderBottomLeftRadius: 20,
            borderBottomRightRadius: 20,
        },
        topRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
        },
        title: {
            color: '#fff',
            fontSize: 16,
        },
        subtitle: {
            color: '#fff',
            fontSize: 22,
            fontWeight: '700',
        },
        bellIcon: {
            backgroundColor: '#fff',
            borderRadius: 18,
            width: 36,
            height: 36,
            justifyContent: 'center',
            alignItems: 'center',
        },
        searchRow: {
            flexDirection: 'row',
            gap: 10,
        },
        searchBox: {
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#fff',
            borderRadius: 10,
            paddingHorizontal: 10,
            height: 44,
        },
        searchInput: {
            flex: 1,
            marginLeft: 8,
            color: '#000',
        },
        dropdown: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#4A5160',
            paddingHorizontal: 12,
            borderRadius: 10,
            height: 44,
            gap: 6,
        },
        dropdownText: {
            color: '#fff',
            fontWeight: '500',
        },
        userIcons: {
            width: 36,
            height: 36,
            borderRadius: '50%',
            objectFit: 'cover'
        },
        userCardAction: {
            flexDirection: 'row',
            gap: 16
        }
    });
    return (
        <>
            <View style={styles.topRow}>
                <View>
                    <Text style={styles.title}>Welcome</Text>
                    <Text style={styles.subtitle}>Robert Fox</Text>
                </View>


                <View style={styles.userCardAction}>
                    <View style={styles.bellIcon}>
                        <Octicons name="bell" size={20} color="#0A55EB" />
                    </View>
                    <View>
                        <Image
                            source={require("../../assets/images/userimage.jpg")}
                            style={styles.userIcons}
                        />
                    </View>
                </View>
            </View>
        </>
    )
}

export default UserHead