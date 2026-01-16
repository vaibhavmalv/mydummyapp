import React, { useEffect, useRef } from 'react';
import {
    Animated,
    Easing,
    Modal,
    Pressable,
    StyleSheet,
    View,
} from 'react-native';

interface BottomSheetProps {
    visible: boolean;
    onClose: () => void;
    height?: number;
    children: React.ReactNode;
}

export default function BottomSheet({
    visible,
    onClose,
    height = 300,
    children,
}: BottomSheetProps) {

    const slideAnim = useRef(new Animated.Value(height)).current;

    useEffect(() => {
        if (visible) {
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 250,
                easing: Easing.out(Easing.ease),
                useNativeDriver: true,
            }).start();
        }
    }, [visible]);

    const closeSheet = () => {
        Animated.timing(slideAnim, {
            toValue: height,
            duration: 200,
            useNativeDriver: true,
        }).start(onClose);
    };

    if (!visible) return null;

    return (
        <Modal transparent animationType="none" visible={visible}>
            <Pressable style={styles.backdrop} onPress={closeSheet} />

            <Animated.View
                style={[
                    styles.sheet,
                    { height, transform: [{ translateY: slideAnim }] },
                ]}
            >
                <View style={styles.handle} />
                {children}
            </Animated.View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
    },
    sheet: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 16,
    },
    handle: {
        width: 50,
        height: 5,
        backgroundColor: '#ccc',
        borderRadius: 10,
        alignSelf: 'center',
        marginBottom: 12,
    },
});
