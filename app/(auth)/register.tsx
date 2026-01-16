import { router } from "expo-router";
import { Button, Text, View } from "react-native";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../store/auth/authSlice";

export default function Register() {
    const dispatch = useDispatch();

    const onRegister = () => {
        // Demo registration: mark user as logged in and go home
        dispatch(
            loginSuccess({
                token: "demo-token",
                user: { name: "New User" },
            })
        );
        router.replace("/");
    };

    return (
        <View>
            <Text style={{ fontSize: 22, marginBottom: 12 }}>Register</Text>
            <Button title="Register" onPress={onRegister} />
            <View style={{ height: 12 }} />
            <Button title="Back to login" onPress={() => router.push("/login")} />
        </View>
    );
}
