import { Sora_400Regular, Sora_500Medium, Sora_700Bold, useFonts } from '@expo-google-fonts/sora';
import { Drawer } from "expo-router/drawer";
import { ActivityIndicator, View } from 'react-native';
import "react-native-gesture-handler";
import { Provider } from "react-redux";
import AppSidebar from "../components/common/AppSidebar";
import { store } from "../store";

export default function RootLayout() {
    const [fontsLoaded] = useFonts({ Sora_400Regular, Sora_500Medium, Sora_700Bold });

    if (!fontsLoaded) {
        return (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                <ActivityIndicator />
            </View>
        );
    }

    return (
        <Provider store={store}>
            <Drawer
                screenOptions={{ headerShown: false }}
                drawerContent={(props) => <AppSidebar {...props}  />}
            >
                <Drawer.Screen
                    name="(auth)"
                    options={{ drawerItemStyle: { display: "none" } }}
                />
                <Drawer.Screen
                    name="first-time-setup"
                    options={{ title: "First Time Setup" }}
                />
            </Drawer>
        </Provider>
    );
} 