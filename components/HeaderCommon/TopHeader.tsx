import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons, Octicons } from '@expo/vector-icons';
import React from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface TopHeaderProps {
    title?: string;
    subtitle?: string;
    showBackButton?: boolean;
    onBackPress?: () => void;
    rightIcon?: string;
    onRightPress?: () => void;
    backgroundColor?: string;
    elevation?: boolean;
}

export default function TopHeader({
    title = 'MyApp',
    subtitle,
    showBackButton = false,
    onBackPress,
    rightIcon,
    onRightPress,
    backgroundColor,
    elevation = true,
}: TopHeaderProps) {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    const styles = StyleSheet.create({
        container: {
            backgroundColor: '#303642',
            paddingHorizontal: 16,
            paddingVertical: 12,
            paddingTop: Platform.OS === 'ios' ? 50 : 25,
            paddingBottom: 25,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottomLeftRadius: 20,
            borderBottomEndRadius: 20,
            ...(elevation && {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 3,
                elevation: 5,
            }),
        },
        leftSection: {
            flexDirection: 'row',
            alignItems: 'center',
            flex: 1,
        },
        titleSection: {
            marginLeft: showBackButton ? 12 : 0,
            flex: 1,
        },
        title: {
            fontSize: 18,
            fontWeight: '600',
            color: '#ffffff',
        },
        subtitle: {
            fontSize: 20,
            color: '#ffffff',
            fontWeight: 700,
            marginTop: 2,
        },
        rightSection: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
        },
        iconButton: {
            padding: 8,
            justifyContent: 'center',
            alignItems: 'center',
        },
        bellIcon: {
            backgroundColor: '#ffffff',
            borderRadius: 100,
            width: 36,
            height: 36,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
        }

    });

    return (
        <View style={styles.container}>
            <View style={styles.leftSection}>
                <View style={styles.titleSection}>
                    <Text style={styles.title}>Welcome </Text>
                    <Text style={styles.subtitle}>Robert Fox</Text>
                    {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
                </View>

                <View>
                    <View style={styles.bellIcon}><Octicons name="bell" size={20} color="black" /></View>
                </View>
            </View>

            {rightIcon && (
                <View style={styles.rightSection}>
                    <TouchableOpacity
                        style={styles.iconButton}
                        onPress={onRightPress}
                        activeOpacity={0.6}
                    >
                        <Ionicons
                            name={rightIcon as any}
                            size={24}
                            color={colors.tint}
                        />
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
}
