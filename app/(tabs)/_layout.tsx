import { useNavigation } from "@react-navigation/native";
import { Tabs } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { AppColors } from "../../constants/variables";

export default function TabsLayout() {
    const navigation = useNavigation();

    const styles = StyleSheet.create({
        card: {
            flexDirection: "row",
            alignItems: "center",
            padding: 10,
        },
        logo: {
            width: 40,      // adjust size as needed
            height: 40,
            resizeMode: "contain",
            marginLeft: 10, // some padding from edge
        },
    });

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                headerTitle: "", // hide the title
                headerLeft: () => (
                    <Image
                        source={require("../../assets/images/logo.png")}
                        style={styles.logo}
                    />
                ),
                headerRight: () => (
                    <TouchableOpacity onPress={() => navigation.openDrawer()}>
                        <View style={styles.card}>
                            <Text style={{ fontSize: 24, color: AppColors.white }}>☰</Text>
                        </View>
                    </TouchableOpacity>
                ),
                headerStyle: {
                    backgroundColor: AppColors.primary,
                },
                headerTintColor: AppColors.white,
            }}
        >
            <Tabs.Screen name="index" options={{ title: "Home" }} />
            <Tabs.Screen name="booking" options={{ title: "Booking" }} />
            <Tabs.Screen name="about" options={{ title: "About" }} />
            <Tabs.Screen name="profile" options={{ title: "Profile" }} />
        </Tabs>
    );
}
