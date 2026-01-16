import UserHead from '@/components/UserHead/UserHead';
import { AntDesign, Feather, FontAwesome, Octicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Image,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View
} from 'react-native';
const styles = StyleSheet.create({
    container: {
        backgroundColor: '#303642',
        paddingTop: Platform.OS === 'ios' ? 50 : 25,
        paddingHorizontal: 16,
        paddingBottom: 20,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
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

    rowContainer: {
        flexDirection: 'row',
        width: '100%',
        gap: 6,
        marginTop: 16,
        marginBottom: -50
    },

    cardField: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: 6,
        gap: 6,
        backgroundColor: '#ffffff',
        borderRadius: 16,
        borderColor: '#1D74F8',
        borderWidth: 1,
        textAlign: 'center'

    },

    antTitle: {
        fontSize: 10,
        textAlign: 'center',
        paddingHorizontal: 5,
    },

    cardFieldElements: {
        backgroundColor: '#E3E3FF',
        width: '100%',
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
        paddingTop: 10,
        paddingBottom: 10,
        borderBottomEndRadius: 24,
        borderBottomStartRadius: 24,
        textAlign: 'center'
    },

    carListCard: {
        marginTop: 50,
        paddingHorizontal: 16,
    },

    carListCardInner: {

    },

    recentText: {
        color: '#292929',
        fontWeight: 500,
        fontSize: 16
    },
    carCard: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 16,
        overflow: 'hidden',
        marginTop: 14,
        elevation: 3,
    },

    carImage: {
        width: 180,
        height: '100%',
    },

    carContent: {
        flex: 1,
        padding: 12,
        justifyContent: 'space-between',
    },

    carTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#8A5A13',
    },

    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginTop: 4,
    },

    locationText: {
        fontSize: 12,
        color: '#6B6B6B',
    },

    priceText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#000',
        marginTop: 6,
    },

    viewMoreRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 6,
    },

    viewMoreText: {
        color: '#9F7624',
        fontWeight: '600',
        fontSize: 13,
    },

    heartIcon: {
        position: 'absolute',
        top: 8,
        right: 8,
        backgroundColor: '#fff',
        padding: 6,
        borderRadius: 20,
        elevation: 4,
    },


});

export default function HomeHeader() {

    const [searchQuery, setSearchQuery] = useState('');
    const [menuVisible, setMenuVisible] = useState(false);
    const [location, setLocation] = useState('Near Me');


    const [sheetVisible, setSheetVisible] = useState(false);
    const [selectedCar, setSelectedCar] = useState(null);

    const openCarSheet = (car: any) => {
        setSelectedCar(car);
        setSheetVisible(true);
    };


    return (
        <View>
            <View style={styles.container} >
                {/* TOP ROW */}
                <UserHead />

                {/* SEARCH + DROPDOWN */}
                <View style={styles.searchRow}>
                    {/* SEARCH */}
                    <View style={styles.searchBox}>
                        <Octicons name="search" size={18} color="#9F7624" />
                        <TextInput
                            placeholder="Search vehicles, VIN, Plate Numbers... "
                            placeholderTextColor="#989898"
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            style={styles.searchInput}
                        />
                    </View>

                    {/* DROPDOWN */}
                    {/* <Menu
                    visible={menuVisible}
                    onDismiss={() => setMenuVisible(false)}
                    anchor={
                        <TouchableOpacity
                            style={styles.dropdown}
                            onPress={() => setMenuVisible(true)}
                        >
                            <Text style={styles.dropdownText}>{location}</Text>
                            <Octicons
                                name="chevron-down"
                                size={16}
                                color="#fff"
                            />
                        </TouchableOpacity>
                    }
                >
                    <Menu.Item
                        title="Near Me"
                        onPress={() => {
                            setLocation('Near Me');
                            setMenuVisible(false);
                        }}
                    />
                    <Menu.Item
                        title="5 KM"
                        onPress={() => {
                            setLocation('5 KM');
                            setMenuVisible(false);
                        }}
                    />
                    <Menu.Item
                        title="10 KM"
                        onPress={() => {
                            setLocation('10 KM');
                            setMenuVisible(false);
                        }}
                    />
                </Menu> */}
                </View>

                <View style={styles.rowContainer}>
                    <View style={styles.cardField}>
                        <View style={[styles.cardFieldElements, { backgroundColor: '#FFF5E6' }]}>
                            <Feather name="calendar" size={24} style={{ textAlign: 'center' }} color="#FD6602" />
                        </View>

                        <Text style={styles.antTitle}>Book Inspection</Text>
                    </View>
                    <View style={styles.cardField}>
                        <View style={[styles.cardFieldElements, { backgroundColor: '#E3E3FF' }]}>
                            <AntDesign name="car" style={{ textAlign: 'center' }} size={24} color="#605DFF" />
                        </View>

                        <Text style={styles.antTitle}>Buy Vehicle</Text>
                    </View>
                    <View style={styles.cardField}>
                        <View style={[styles.cardFieldElements, { backgroundColor: '#D5FFD8' }]}>
                            <Feather name="shopping-cart" size={24} style={{ textAlign: 'center' }} color="#02A80D" />
                        </View>

                        <Text style={styles.antTitle}>Sell Vehicle</Text>
                    </View>
                    <View style={styles.cardField}>
                        <View style={[styles.cardFieldElements, { backgroundColor: '#FFE3FB' }]}>
                            <AntDesign name="file" style={{ textAlign: 'center' }} size={24} color="#FF37E6" />
                        </View>

                        <Text style={styles.antTitle}>My Report</Text>
                    </View>
                </View>
            </View>

            <View style={styles.carListCard}>
                <Text style={styles.recentText}>Recently Viewed</Text>

                <ScrollView
                    style={styles.carListCardInner}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 120 }}>
                    <View style={styles.carListCardInner}>
                        <View style={styles.carCard}>
                            <View>
                                <Image
                                    source={require("../../../assets/images/listImage.png")}
                                    style={styles.carImage} resizeMode="cover"
                                />

                                <View style={styles.heartIcon}>
                                    <FontAwesome name="heart" size={16} color="#9F7624" />
                                </View>
                            </View>

                            <View style={styles.carContent}>
                                <View>
                                    <Text
                                        style={styles.carTitle}
                                        onPress={() =>
                                            openCarSheet({
                                                title: 'Used 2026 Audi A3',
                                                price: '$44,455',
                                                location: '59 miles from Highland, OH',
                                            })
                                        }
                                    >
                                        Used 2026 Audi A3
                                    </Text>

                                    <View style={styles.locationRow}>
                                        <Octicons name="location" size={12} color="#9F7624" />
                                        <Text style={styles.locationText}>
                                            59 miles from Highland, OH
                                        </Text>
                                    </View>

                                    <Text style={styles.priceText}>$44,455</Text>
                                </View>

                                <View style={styles.viewMoreRow}>
                                    <Text style={styles.viewMoreText}>View More</Text>
                                    <Octicons name="chevron-right" size={18} color="#9F7624" />
                                </View>
                            </View>
                        </View>

                        {/* CARD 2 */}
                        <View style={styles.carCard}>
                            <View>
                                <Image
                                    source={require("../../../assets/images/listImage.png")}
                                    style={styles.carImage} resizeMode="cover"
                                />
                                <View style={styles.heartIcon}>
                                    <FontAwesome name="heart" size={16} color="#9F7624" />

                                </View>
                            </View>

                            <View style={styles.carContent}>
                                <View>
                                    <Text style={styles.carTitle}>
                                        New 2026 Audi A3 Premium Plus
                                    </Text>

                                    <View style={styles.locationRow}>
                                        <Octicons name="location" size={12} color="#9F7624" />
                                        <Text style={styles.locationText}>
                                            59 miles from Highland, OH
                                        </Text>
                                    </View>

                                    <Text style={styles.priceText}>$45,510</Text>
                                </View>

                                <View style={styles.viewMoreRow}>
                                    <Text style={styles.viewMoreText}>View More</Text>
                                    <Octicons name="chevron-right" size={18} color="#9F7624" />
                                </View>
                            </View>
                        </View>
                        <View style={styles.carCard}>
                            <View>
                                <Image
                                    source={require("../../../assets/images/listImage.png")}
                                    style={styles.carImage} resizeMode="cover"
                                />
                                <View style={styles.heartIcon}>
                                    <FontAwesome name="heart" size={16} color="#9F7624" />

                                </View>
                            </View>

                            <View style={styles.carContent}>
                                <View>
                                    <Text style={styles.carTitle}>
                                        New 2026 Audi A3 Premium Plus
                                    </Text>

                                    <View style={styles.locationRow}>
                                        <Octicons name="location" size={12} color="#9F7624" />
                                        <Text style={styles.locationText}>
                                            59 miles from Highland, OH
                                        </Text>
                                    </View>

                                    <Text style={styles.priceText}>$45,510</Text>
                                </View>

                                <View style={styles.viewMoreRow}>
                                    <Text style={styles.viewMoreText}>View More</Text>
                                    <Octicons name="chevron-right" size={18} color="#9F7624" />
                                </View>
                            </View>
                        </View>
                        <View style={styles.carCard}>
                            <View>
                                <Image
                                    source={require("../../../assets/images/listImage.png")}
                                    style={styles.carImage} resizeMode="cover"
                                />
                                <View style={styles.heartIcon}>
                                    <FontAwesome name="heart" size={16} color="#9F7624" />

                                </View>
                            </View>

                            <View style={styles.carContent}>
                                <View>
                                    <Text style={styles.carTitle}>
                                        New 2026 Audi A3 Premium Plus
                                    </Text>

                                    <View style={styles.locationRow}>
                                        <Octicons name="location" size={12} color="#9F7624" />
                                        <Text style={styles.locationText}>
                                            59 miles from Highland, OH
                                        </Text>
                                    </View>

                                    <Text style={styles.priceText}>$45,510</Text>
                                </View>

                                <View style={styles.viewMoreRow}>
                                    <Text style={styles.viewMoreText}>View More</Text>
                                    <Octicons name="chevron-right" size={18} color="#9F7624" />
                                </View>
                            </View>
                        </View>
                        <View style={styles.carCard}>
                            <View>
                                <Image
                                    source={require("../../../assets/images/listImage.png")}
                                    style={styles.carImage} resizeMode="cover"
                                />
                                <View style={styles.heartIcon}>
                                    <FontAwesome name="heart" size={16} color="#9F7624" />

                                </View>
                            </View>

                            <View style={styles.carContent}>
                                <View>
                                    <Text style={styles.carTitle}>
                                        New 2026 Audi A3 Premium Plus
                                    </Text>

                                    <View style={styles.locationRow}>
                                        <Octicons name="location" size={12} color="#9F7624" />
                                        <Text style={styles.locationText}>
                                            59 miles from Highland, OH
                                        </Text>
                                    </View>

                                    <Text style={styles.priceText}>$45,510</Text>
                                </View>

                                <View style={styles.viewMoreRow}>
                                    <Text style={styles.viewMoreText}>View More</Text>
                                    <Octicons name="chevron-right" size={18} color="#9F7624" />
                                </View>
                            </View>
                        </View>
                        <View style={styles.carCard}>
                            <View>
                                <Image
                                    source={require("../../../assets/images/listImage.png")}
                                    style={styles.carImage} resizeMode="cover"
                                />
                                <View style={styles.heartIcon}>
                                    <FontAwesome name="heart" size={16} color="#9F7624" />

                                </View>
                            </View>

                            <View style={styles.carContent}>
                                <View>
                                    <Text style={styles.carTitle}>
                                        New 2026 Audi A3 Premium Plus
                                    </Text>

                                    <View style={styles.locationRow}>
                                        <Octicons name="location" size={12} color="#9F7624" />
                                        <Text style={styles.locationText}>
                                            59 miles from Highland, OH
                                        </Text>
                                    </View>

                                    <Text style={styles.priceText}>$45,510</Text>
                                </View>

                                <View style={styles.viewMoreRow}>
                                    <Text style={styles.viewMoreText}>View More</Text>
                                    <Octicons name="chevron-right" size={18} color="#9F7624" />
                                </View>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </View>
        </View>
    );
}
