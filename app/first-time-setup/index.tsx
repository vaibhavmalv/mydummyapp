import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
    Dimensions,
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppColors, AppFonts, FontSizes } from "../../constants/variables";

const { width, height } = Dimensions.get("window");

const slides = [
    require("../../assets/images/slideimg1.png"),
    require("../../assets/images/slideimg2.png"),
];

export default function FirstTimeStepOne() {
    const router = useRouter();
    const [activeIndex, setActiveIndex] = useState(0);
    const flatListRef = useRef(null);

    const onScroll = (event) => { 
        const index = Math.round(
            event.nativeEvent.contentOffset.x / width
        );
        setActiveIndex(index);

    };

    return (
        <View
            // source={require("../../assets/images/startup-screen.jpg")}
            style={styles.backgroundImage}
             

        >
            <View style={styles.backgroundImageView} />

            <SafeAreaView style={styles.safeArea}>
                {/* SLIDER */}
                <View style={styles.sliderWrapper}>
                    <FlatList
                        ref={flatListRef}
                        data={slides}
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        onScroll={onScroll}
                        keyExtractor={(_, index) => index.toString()}
                        renderItem={({ item }) => (
                            <Image
                                source={item}
                                style={styles.slideImage}
                            />
                        )}
                    />

                    {/* DOTS */}
                    <View style={styles.dotsContainer}>
                        {slides.map((_, index) => (
                            <View
                                key={index}
                                style={[
                                    styles.dot,
                                    activeIndex === index &&
                                    styles.activeDot,
                                ]}
                            />
                        ))} 
                    </View>
                </View>

                {/* CONTENT */}
                <View style={styles.container}>
                    <View>
                        <Text style={styles.title}>
                            Real Inspections. Real Experts
                        </Text>
                        <Text style={styles.subtitle}>
                            Request a professional inspection anywhere in Nigeria.
                            Get a detailed report with photos, videos, OBD readings.
                        </Text>
                    </View>

                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => router.push("/")}
                    >
                        <Text style={styles.buttonText}>
                            Get Started
                        </Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    backgroundImageView: {
        position: "absolute",
        width: 310,
        height: 726,
        backgroundColor: "rgba(29, 48, 134, 0.06)",
        top: -130,
        left: 100,
        borderRadius: 8,
        opacity: 1,
        transform: [{ rotate: "-52.3deg" }],
        
    },


    backgroundImage: {
        flex: 1,
        width: "100%",
        zIndex: 2
    },

    safeArea: {
        flex: 1,
    },

    sliderWrapper: {
        paddingTop: 150,
        height: height * 0.60,
        justifyContent: "center",

    },

    slideImage: {
        width,
        height: 200,
        resizeMode: "contain",
    },

    dotsContainer: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 12,
    },

    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: "#DECA66",
        marginHorizontal: 4,
    },

    activeDot: {
        backgroundColor: AppColors.primary,
        width: 16,
    },

    container: {
        flex: 1,
        padding: 20,
        justifyContent: "flex-end",
    },

    title: {
        fontSize: FontSizes.title,
        fontFamily: AppFonts.Sora.bold,
        color: AppColors.black,
        textAlign: "center",
    },

    subtitle: {
        color: AppColors.muted,
        marginTop: 10,
        fontFamily: AppFonts.Sora.regular,
        textAlign: "center",
        fontWeight: 400
    },

    button: {
        marginTop: 'auto',
        backgroundColor: AppColors.primary,
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: "center",
    },

    buttonText: {
        color: AppColors.white,
        fontFamily: AppFonts.Sora.medium,
        fontSize: 16,
    },
});
