import { useRouter, useSearchParams } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { AppColors, AppFonts, FontSizes } from "../../constants/variables";

export default function FirstTimeStepTwo() {
    const router = useRouter();
    const params = useSearchParams();
    const name = params.name || "Demo User";
    const email = params.email || "demo@example.com";

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Step 2 — Summary</Text>

            <Text style={styles.label}>Name: <Text style={styles.value}>{name}</Text></Text>
            <Text style={styles.label}>Email: <Text style={styles.value}>{email}</Text></Text>

            <TouchableOpacity style={styles.button} onPress={() => router.replace("/")}
                testID="fts-finish">
                <Text style={styles.buttonText}>Finish</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: AppColors.background },
    title: { fontSize: FontSizes.title, fontWeight: "700", marginBottom: 20, fontFamily: AppFonts.Sora.bold },
    label: { marginTop: 10, marginBottom: 6, color: "#333", fontFamily: AppFonts.Sora.regular },
    value: { fontWeight: "600", fontFamily: AppFonts.Sora.medium },
    button: {
        marginTop: 30,
        backgroundColor: AppColors.primary,
        padding: 12,
        borderRadius: 8,
        alignItems: "center",
    },
    buttonText: { color: AppColors.white, fontWeight: "600", fontFamily: AppFonts.Sora.medium },
});
