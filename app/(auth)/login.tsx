import { router } from "expo-router";
import React from "react";
import {
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../store/auth/authSlice";

export default function Login() {
    const dispatch = useDispatch();

    const onLogin = () => {
        dispatch(
            loginSuccess({
                token: "demo-token",
                user: { name: "User" }
            })
        );
        router.replace("/");
    };

    return (
        <View style={styles.container}>
            {/* Logo */}
            <View style={styles.logoWrapper}>
                <Image
                    source={require("../../assets/images/logo.png")}
                    style={styles.logo}
                    resizeMode="contain"
                />
            </View>

            {/* Heading */}
            <Text style={styles.title}>Log In</Text>
            <Text style={styles.subtitle}>Find your dream car!</Text>

            {/* Email / Phone */}
            <Text style={styles.label}>Enter Phone / Email</Text>
            <TextInput
                placeholder="Enter Phone / Email"
                style={styles.input}
                placeholderTextColor="#9CA3AF"
            />

            {/* Password */}
            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordWrapper}>
                <TextInput
                    placeholder="********"
                    secureTextEntry
                    style={styles.passwordInput}
                    placeholderTextColor="#9CA3AF"
                />
                <Text style={styles.eyeIcon}>👁</Text>
            </View>

            {/* Forgot */}
            <TouchableOpacity style={styles.forgotWrapper}>
                <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>

            {/* Button */}
            <TouchableOpacity style={styles.loginButton} onPress={onLogin}>
                <Text style={styles.loginButtonText}>Log In</Text>
            </TouchableOpacity>

            {/* Footer */}
            <View style={styles.footer}>
                <Text style={styles.footerText}>Don’t have an account?</Text>
                <TouchableOpacity onPress={() => router.push("/register")}>
                    <Text style={styles.signUpText}> Sign Up</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F9FAFB",
        paddingHorizontal: 24,
        paddingTop: 0
    },

    logoWrapper: {
        alignItems: "center",
        marginBottom: 20
    },

    logo: {
        width: 90,
        height: 90,
        borderRadius: 16
    },

    title: {
        fontSize: 24,
        fontWeight: "700",
        textAlign: "center",
        color: "#111827"
    },

    subtitle: {
        fontSize: 14,
        textAlign: "center",
        color: "#6B7280",
        marginBottom: 32
    },

    label: {
        fontSize: 14,
        fontWeight: "500",
        color: "#111827",
        marginBottom: 6
    },

    input: {
        height: 48,
        borderWidth: 1,
        borderColor: "#E5E7EB",
        borderRadius: 8,
        paddingHorizontal: 14,
        marginBottom: 16,
        fontSize: 14
    },

    passwordWrapper: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#E5E7EB",
        borderRadius: 8,
        paddingHorizontal: 14,
        height: 48
    },

    passwordInput: {
        flex: 1,
        fontSize: 14
    },

    eyeIcon: {
        fontSize: 16,
        color: "#6B7280"
    },

    forgotWrapper: {
        alignItems: "flex-end",
        marginTop: 8,
        marginBottom: 24
    },

    forgotText: {
        fontSize: 13,
        color: "#B45309",
        fontWeight: "500"
    },

    loginButton: {
        height: 50,
        backgroundColor: "#A67C2D",
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center"
    },

    loginButtonText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "600"
    },

    footer: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 24
    },

    footerText: {
        fontSize: 14,
        color: "#111827"
    },

    signUpText: {
        fontSize: 14,
        color: "#B45309",
        fontWeight: "600"
    }
});
