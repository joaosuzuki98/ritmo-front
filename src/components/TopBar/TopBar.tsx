import { useContext, useEffect, useRef, useState } from 'react'
import {
    AccessibilityInfo,
    Animated,
    Easing,
    Pressable,
    Text,
    View,
    useWindowDimensions,
} from 'react-native'
import { Fire, Lightning, List } from 'phosphor-react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { CurrentMascotContext, Mascot } from '../Mascot'
import { topBarStyles } from './TopBar.styles'
import { getResponsiveScale } from '../../styles/responsive'
import { useTranslation } from '../../localization/useTranslation'
import { ProfileNavigationContext } from './ProfileNavigationContext'

export type TopBarProps = {
    userName: string
    totalAccessDays: number
    totalPoints: number
    onProfilePress: () => void
    onMenuPress: () => void
}

export const TopBar = ({
    userName,
    totalAccessDays,
    totalPoints,
    onProfilePress,
    onMenuPress,
}: TopBarProps) => {
    const { width } = useWindowDimensions()
    const { top } = useSafeAreaInsets()
    const { t } = useTranslation()
    const openProfile = useContext(ProfileNavigationContext)
    const mascotType = useContext(CurrentMascotContext)
    const scale = getResponsiveScale(width)
    const previousPoints = useRef(totalPoints)
    const progress = useRef(new Animated.Value(1)).current
    const [gainedPoints, setGainedPoints] = useState(0)
    const isReducedMotion = useRef(true)

    useEffect(() => {
        let isActive = true
        let hasMotionChange = false
        AccessibilityInfo.isReduceMotionEnabled()
            .then(value => {
                if (isActive && !hasMotionChange)
                    isReducedMotion.current = value
            })
            .catch(() => undefined)
        const subscription = AccessibilityInfo.addEventListener(
            'reduceMotionChanged',
            value => {
                hasMotionChange = true
                isReducedMotion.current = value
                if (value) {
                    progress.stopAnimation()
                    progress.setValue(1)
                }
            },
        )
        return () => {
            isActive = false
            subscription.remove()
        }
    }, [progress])

    useEffect(() => {
        const difference = totalPoints - previousPoints.current
        previousPoints.current = totalPoints
        progress.stopAnimation()
        if (difference <= 0 || isReducedMotion.current) {
            progress.setValue(1)
            return
        }
        setGainedPoints(difference)
        progress.setValue(0)
        const animation = Animated.timing(progress, {
            toValue: 1,
            duration: 1000,
            easing: Easing.out(Easing.quad),
            useNativeDriver: true,
        })
        animation.start()
        return () => animation.stop()
    }, [totalPoints, progress])

    const pointsScale = progress.interpolate({
        inputRange: [0, 0.2, 0.5, 1],
        outputRange: [1, 1.2, 1, 1],
    })
    const gainOpacity = progress.interpolate({
        inputRange: [0, 0.1, 0.7, 1],
        outputRange: [0, 1, 1, 0],
    })
    const gainTranslateY = progress.interpolate({
        inputRange: [0, 1],
        outputRange: [0, -20 * scale],
    })

    return (
        <View
            style={[
                topBarStyles.container,
                {
                    minHeight: 88 * scale + top,
                    paddingHorizontal: 20 * scale,
                    paddingTop: top,
                },
            ]}
            accessibilityRole="header"
        >
            <Pressable
                accessibilityLabel={t('Open user profile')}
                accessibilityRole="button"
                onPress={openProfile ?? onProfilePress}
                style={[
                    topBarStyles.profile,
                    {
                        borderRadius: 32 * scale,
                        height: 64 * scale,
                        width: 64 * scale,
                    },
                ]}
            >
                <Mascot
                    type={mascotType}
                    height={56 * scale}
                    width={56 * scale}
                />
            </Pressable>
            <View style={[topBarStyles.identity, { marginLeft: 12 * scale }]}>
                <Text
                    numberOfLines={1}
                    style={[topBarStyles.name, { fontSize: 24 * scale }]}
                >
                    {userName}
                </Text>
            </View>
            <View style={[topBarStyles.stats, { gap: 12 * scale }]}>
                <Animated.View
                    style={[
                        topBarStyles.stat,
                        { gap: 4 * scale, transform: [{ scale: pointsScale }] },
                    ]}
                >
                    <Lightning
                        color={topBarStyles.lightning.color}
                        size={29 * scale}
                        weight="fill"
                    />
                    <Text
                        style={[
                            topBarStyles.statValue,
                            { fontSize: 24 * scale },
                        ]}
                    >
                        {totalPoints}
                    </Text>
                    <Animated.Text
                        accessible={false}
                        pointerEvents="none"
                        style={[
                            topBarStyles.gainedPoints,
                            {
                                fontSize: 16 * scale,
                                opacity: gainOpacity,
                                transform: [{ translateY: gainTranslateY }],
                            },
                        ]}
                    >
                        +{gainedPoints} XP
                    </Animated.Text>
                </Animated.View>
                <View style={[topBarStyles.stat, { gap: 4 * scale }]}>
                    <Fire
                        color={topBarStyles.fire.color}
                        size={27 * scale}
                        weight="fill"
                    />
                    <Text
                        style={[
                            topBarStyles.statValue,
                            { fontSize: 24 * scale },
                        ]}
                    >
                        {totalAccessDays}
                    </Text>
                </View>
            </View>
            <Pressable
                accessibilityLabel={t('Open menu')}
                accessibilityRole="button"
                onPress={onMenuPress}
                style={[
                    topBarStyles.menu,
                    { marginLeft: 16 * scale, padding: 6 * scale },
                ]}
            >
                <List
                    color={topBarStyles.menuText.color}
                    size={34 * scale}
                    weight="regular"
                />
            </Pressable>
        </View>
    )
}
