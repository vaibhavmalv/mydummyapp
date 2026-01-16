import { DrawerContentScrollView } from "@react-navigation/drawer";
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { useDispatch } from "react-redux";
import { AppColors, AppFonts, FontSizes } from "../../constants/variables";
import { logout } from "../../store/auth/authSlice";


const drawerStyles = StyleSheet.create({
    container: {
        backgroundColor: AppColors.primary,
        padding: 20,
        borderTopRightRadius: 16,
        borderBottomRightRadius: 16,
        borderWidth: 0,

    },
    link: {
        fontSize: FontSizes.lg,
        color: AppColors.white,
        marginBottom: 20,
        fontFamily: AppFonts.Sora.regular,
    },
});

export default function AppSidebar() {
    const dispatch = useDispatch();


    return (
        <DrawerContentScrollView style={drawerStyles.container}>
            <TouchableOpacity onPress={() => router.push("/")}>
                <Text style={drawerStyles.link}>Home</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push("/booking")}>
                <Text style={drawerStyles.link}>Booking</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push("/about")}>
                <Text style={drawerStyles.link}>About Us</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push("/first-time-setup")}>
                <Text style={drawerStyles.link}>First Time Setup</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {
                dispatch(logout());
                router.replace("/login");
            }}>
                <Text>Logout</Text>
            </TouchableOpacity>
        </DrawerContentScrollView>
    );
}