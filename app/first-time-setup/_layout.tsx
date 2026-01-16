import { AppColors } from "@/constants/variables";
import { Stack } from "expo-router";
import React from "react";

export default function FirstTimeLayout() {
    return (
        <Stack
            screenOptions={{
                headerShown: false,
                headerStyle: { backgroundColor: AppColors.primary },
                headerTintColor: AppColors.white,
            }}
        >
            <Stack.Screen name="index" options={{ title: "First Time Setup" }} />
            <Stack.Screen name="step2" options={{ title: "Step 2" }} />
        </Stack>
    );
}
