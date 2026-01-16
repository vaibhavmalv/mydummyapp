import { Slot } from "expo-router";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AuthLayout() {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.card}>
                <Slot />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#F9FAFB",
        padding: 16,
    },
    card: {
        width: "100%",
        maxWidth: 480,
        padding: 0,
        borderRadius: 12,
        backgroundColor: "#F9FAFB",
        elevation: 2,
    },
});
