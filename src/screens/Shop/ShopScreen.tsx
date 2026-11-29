import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
    Alert,
    Animated,
    Easing,
    Image,
    KeyboardAvoidingView,
    PanResponder,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native'
import type { ComponentRef } from 'react'
import type { LayoutChangeEvent } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import CosmicDust from '../../assets/images/cosmic-dust.svg'
import MarsMascot from '../../assets/images/mascot/mars/mars-mascot.svg'
import SunMascot from '../../assets/images/mascot/sun/sun-mascot.svg'
import VenusMascot from '../../assets/images/mascot/venus/venus-mascot.svg'
import { StarBackground } from '../../components/StarBackground'
import { TopBar } from '../../components/TopBar'
import type { User } from '../../database'
import { useTranslation } from '../../localization/useTranslation'
import { useFocusedInputScroll } from '../../hooks/useFocusedInputScroll'
import { useShopMutation } from '../../queries/useShopMutation'
import { colors } from '../../styles/colors'
import { spacing } from '../../styles/spacing'
import { typography } from '../../styles/typography'
import { parseOwnedMascots } from '../../utils/ownedMascots'

type ShopScreenProps = {
    currentUser: User
    totalAccessDays: number
    onMenuPress: () => void
    onProfilePress: () => void
    onBack: () => void
}

const mascots = [
    {
        name: 'Mars',
        image: MarsMascot,
        color: colors.shopMars,
        font: Platform.select({
            android: 'trade-winds-regular',
            default: typography.shopMarsFontFamily,
        }),
        description: 'A bold companion to keep you moving forward.',
        price: 1500,
    },
    {
        name: 'Venus',
        image: VenusMascot,
        color: colors.shopVenus,
        font: Platform.select({
            android: 'fleur-de-leah-regular',
            default: typography.shopVenusFontFamily,
        }),
        description: 'A graceful companion to brighten your journey.',
        price: 1500,
    },
    {
        name: 'Sun',
        image: SunMascot,
        color: colors.shopSun,
        font: Platform.select({
            android: 'fredericka-the-great-regular',
            default: typography.shopSunFontFamily,
        }),
        description: 'A radiant companion to bring sunshine to your day.',
        price: 1500,
    },
]

// The plan artwork includes an 80px glow outside the card's left edge.
const planImageWidth = 1680
const planImageHeight = 1392
const planCardWidth = 1600
const planLeftInset = planImageWidth - planCardWidth
const carouselOffsets = [-2, -1, 0, 1, 2]
const carouselDuration = 320

export const ShopScreen = ({
    currentUser,
    totalAccessDays,
    onMenuPress,
    onProfilePress,
    onBack,
}: ShopScreenProps) => {
    const { t } = useTranslation()
    const { bottom } = useSafeAreaInsets()
    const redeemRowRef = useRef<ComponentRef<typeof View>>(null)
    const { scrollRef, ensureFocusedInputVisible, handleScroll } =
        useFocusedInputScroll(redeemRowRef)
    const shopMutation = useShopMutation(currentUser.id)
    const [selectedIndex, setSelectedIndex] = useState(1)
    const [displayIndex, setDisplayIndex] = useState(1)
    const [code, setCode] = useState('')
    const [viewportWidth, setViewportWidth] = useState(0)
    const carouselProgress = useRef(new Animated.Value(1)).current
    const isCarouselAnimating = useRef(false)
    const bannerWidth = Math.max(0, viewportWidth - spacing.lg * 2)
    const mascotSize = bannerWidth * 0.36
    const carouselStep = bannerWidth * 0.375
    const selected =
        mascots[
            ((displayIndex % mascots.length) + mascots.length) % mascots.length
        ]
    const isOwned = parseOwnedMascots(
        currentUser.ownedMascotsSnapshot,
    ).includes(selected.name.toLowerCase() as 'mars' | 'venus' | 'sun')
    const handleCarouselMove = useCallback(
        (direction: -1 | 0 | 1) => {
            if (isCarouselAnimating.current) return
            isCarouselAnimating.current = true
            setDisplayIndex(selectedIndex + direction)
            Animated.timing(carouselProgress, {
                toValue: selectedIndex + direction,
                duration: carouselDuration,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: true,
            }).start(({ finished }) => {
                if (finished) setSelectedIndex(selectedIndex + direction)
                else setDisplayIndex(selectedIndex)
                isCarouselAnimating.current = false
            })
        },
        [carouselProgress, selectedIndex],
    )
    useEffect(() => () => carouselProgress.stopAnimation(), [carouselProgress])
    const panResponder = useMemo(
        () =>
            PanResponder.create({
                onMoveShouldSetPanResponder: (_, gesture) =>
                    !isCarouselAnimating.current &&
                    carouselStep > 0 &&
                    Math.abs(gesture.dx) > 15 &&
                    Math.abs(gesture.dx) > Math.abs(gesture.dy),
                onPanResponderMove: (_, gesture) => {
                    if (isCarouselAnimating.current || carouselStep <= 0) return
                    const offset = Math.max(
                        -1,
                        Math.min(1, -gesture.dx / carouselStep),
                    )
                    carouselProgress.setValue(selectedIndex + offset)
                    setDisplayIndex(
                        selectedIndex +
                            (offset >= 0.5 ? 1 : offset <= -0.5 ? -1 : 0),
                    )
                },
                onPanResponderRelease: (_, gesture) => {
                    const shouldChange =
                        Math.abs(gesture.dx) >=
                            Math.min(40, carouselStep * 0.3) ||
                        (Math.abs(gesture.dx) > 15 &&
                            Math.abs(gesture.vx) > 0.5)
                    handleCarouselMove(
                        shouldChange ? (gesture.dx < 0 ? 1 : -1) : 0,
                    )
                },
                onPanResponderTerminate: () => handleCarouselMove(0),
            }),
        [carouselProgress, carouselStep, handleCarouselMove, selectedIndex],
    )
    const handlePreview = () =>
        Alert.alert(
            t('Shop preview'),
            t('Purchases and code redemption are not available yet.'),
        )
    const handleShopOperation = async (
        input: Parameters<typeof shopMutation.mutateAsync>[0],
    ) => {
        try {
            await shopMutation.mutateAsync(input)
            if (input.type === 'redeem') setCode('')
            Alert.alert(t('Success'), t('Shop operation completed.'))
        } catch (error) {
            const errors: Record<string, string> = {
                INSUFFICIENT_DUST: 'Not enough cosmic dust.',
                MASCOT_ALREADY_OWNED: 'You already own this mascot.',
                CODE_ALREADY_REDEEMED: 'You have already redeemed this code.',
                INVALID_REDEEM_CODE: 'This code is invalid or unavailable.',
            }
            const message =
                error instanceof Error && error.message === 'SHOP_SYNC_PENDING'
                    ? 'The operation succeeded, but the balance could not be synced. Retry the same action.'
                    : error instanceof Error &&
                      error.message === 'SHOP_PENDING_OTHER'
                    ? 'Retry your previous shop action before starting another.'
                    : error instanceof Error && errors[error.message]
                    ? errors[error.message]
                    : 'Could not complete the shop action. Check your connection and try again.'
            Alert.alert(t('Shop'), t(message))
        }
    }
    const handleLayout = (event: LayoutChangeEvent) => {
        setViewportWidth(event.nativeEvent.layout.width)
        ensureFocusedInputVisible()
    }

    return (
        <View style={styles.root}>
            <StarBackground />
            <TopBar
                onMenuPress={onMenuPress}
                onProfilePress={onProfilePress}
                totalAccessDays={totalAccessDays}
                totalPoints={currentUser.totalPoints}
                userName={currentUser.name}
            />
            <View style={styles.header}>
                <Pressable
                    accessibilityLabel={t('Back to previous screen')}
                    accessibilityRole="button"
                    onPress={onBack}
                    style={styles.back}
                >
                    <Text style={styles.backText}>{t('Back')}</Text>
                </Pressable>
            </View>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.scroll}
            >
                <ScrollView
                    ref={scrollRef}
                    onLayout={handleLayout}
                    onContentSizeChange={ensureFocusedInputVisible}
                    onFocus={ensureFocusedInputVisible}
                    onScroll={handleScroll}
                    scrollEventThrottle={16}
                    style={styles.scroll}
                    contentContainerStyle={[
                        styles.content,
                        { paddingBottom: bottom + spacing.xl },
                    ]}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.titleRow}>
                        <Text style={styles.sectionTitle}>{t('Shop')}</Text>
                        <View
                            accessibilityLabel={`${t('Cosmic dust balance')}: ${
                                currentUser.cosmicDust ?? 0
                            }`}
                            style={styles.dustRow}
                        >
                            <CosmicDust width={24} height={24} />
                            <Text style={styles.dustText}>
                                {currentUser.cosmicDust ?? 0}
                            </Text>
                        </View>
                    </View>
                    <Pressable
                        accessibilityLabel={t('Cosmic dust bundle')}
                        accessibilityRole="button"
                        onPress={handlePreview}
                    >
                        <Image
                            source={require('../../assets/images/ads/cosmic-dust-bundle-1.png')}
                            resizeMode="contain"
                            style={[
                                styles.bundle,
                                {
                                    width: bannerWidth,
                                    height: bannerWidth * (960 / 1600),
                                },
                            ]}
                        />
                    </Pressable>

                    <Text style={[styles.sectionTitle, styles.sectionSpacing]}>
                        {t('Mascots')}
                    </Text>
                    <View
                        style={[styles.carousel, { height: mascotSize }]}
                        {...panResponder.panHandlers}
                    >
                        {carouselOffsets.map(offset => {
                            const position = selectedIndex + offset
                            const index =
                                ((position % mascots.length) + mascots.length) %
                                mascots.length
                            const mascot = mascots[index]
                            const Mascot = mascot.image
                            const isSelected = offset === 0
                            const isVisible = Math.abs(offset) <= 1
                            const inputRange = [
                                position - 2,
                                position - 1,
                                position,
                                position + 1,
                                position + 2,
                            ]
                            return (
                                <Animated.View
                                    key={position}
                                    accessibilityElementsHidden={!isVisible}
                                    importantForAccessibility={
                                        isVisible
                                            ? 'auto'
                                            : 'no-hide-descendants'
                                    }
                                    pointerEvents={isVisible ? 'auto' : 'none'}
                                    style={[
                                        styles.mascotSlot,
                                        isSelected && styles.selectedMascotSlot,
                                        {
                                            left:
                                                (bannerWidth - mascotSize) / 2,
                                            width: mascotSize,
                                            height: mascotSize,
                                            opacity:
                                                carouselProgress.interpolate({
                                                    inputRange,
                                                    outputRange: [
                                                        0, 1, 1, 1, 0,
                                                    ],
                                                    extrapolate: 'clamp',
                                                }),
                                            transform: [
                                                {
                                                    translateX:
                                                        carouselProgress.interpolate(
                                                            {
                                                                inputRange,
                                                                outputRange: [
                                                                    carouselStep *
                                                                        2,
                                                                    carouselStep,
                                                                    0,
                                                                    -carouselStep,
                                                                    -carouselStep *
                                                                        2,
                                                                ],
                                                                extrapolate:
                                                                    'clamp',
                                                            },
                                                        ),
                                                },
                                                {
                                                    translateY:
                                                        carouselProgress.interpolate(
                                                            {
                                                                inputRange,
                                                                outputRange: [
                                                                    mascotSize *
                                                                        0.15,
                                                                    mascotSize *
                                                                        0.15,
                                                                    0,
                                                                    mascotSize *
                                                                        0.15,
                                                                    mascotSize *
                                                                        0.15,
                                                                ],
                                                                extrapolate:
                                                                    'clamp',
                                                            },
                                                        ),
                                                },
                                                {
                                                    scale: carouselProgress.interpolate(
                                                        {
                                                            inputRange,
                                                            outputRange: [
                                                                0.7, 0.7, 1,
                                                                0.7, 0.7,
                                                            ],
                                                            extrapolate:
                                                                'clamp',
                                                        },
                                                    ),
                                                },
                                            ],
                                        },
                                    ]}
                                >
                                    <Pressable
                                        accessibilityLabel={
                                            isVisible
                                                ? t('Select {{name}}', {
                                                      name: mascot.name,
                                                  })
                                                : undefined
                                        }
                                        accessibilityRole="button"
                                        accessibilityState={{
                                            selected: isSelected,
                                        }}
                                        onPress={() => {
                                            if (offset === -1 || offset === 1)
                                                handleCarouselMove(offset)
                                        }}
                                        style={styles.mascotButton}
                                    >
                                        <Mascot width="100%" height="100%" />
                                    </Pressable>
                                </Animated.View>
                            )
                        })}
                    </View>
                    <Text
                        style={[
                            styles.mascotName,
                            {
                                color: selected.color,
                                fontFamily: selected.font,
                            },
                        ]}
                    >
                        {selected.name}
                    </Text>
                    <Text
                        style={[styles.description, { color: selected.color }]}
                    >
                        {t(selected.description)}
                    </Text>
                    <Pressable
                        accessibilityLabel={t(isOwned ? 'Owned' : 'Buy now')}
                        accessibilityRole="button"
                        disabled={shopMutation.isPending || isOwned}
                        onPress={() =>
                            handleShopOperation({
                                type: 'purchase',
                                value: selected.name.toLowerCase() as
                                    | 'mars'
                                    | 'venus'
                                    | 'sun',
                            })
                        }
                        style={styles.buyButton}
                    >
                        <Text style={styles.buyText}>
                            {t(isOwned ? 'Owned' : 'Buy now')}{' '}
                        </Text>
                        {!isOwned && <CosmicDust width={24} height={24} />}
                        {!isOwned && (
                            <Text style={styles.buyText}>{selected.price}</Text>
                        )}
                    </Pressable>

                    <Text style={[styles.sectionTitle, styles.sectionSpacing]}>
                        {t('Plans')}
                    </Text>
                    <Pressable
                        accessibilityLabel={t('Ritmo Plus plan')}
                        accessibilityRole="button"
                        onPress={handlePreview}
                        style={[styles.plan, { width: bannerWidth }]}
                    >
                        <Image
                            source={require('../../assets/images/ads/plan-card-1.png')}
                            resizeMode="contain"
                            style={{
                                width:
                                    bannerWidth *
                                    (planImageWidth / planCardWidth),
                                height:
                                    bannerWidth *
                                    (planImageHeight / planCardWidth),
                                marginLeft:
                                    -bannerWidth *
                                    (planLeftInset / planCardWidth),
                            }}
                        />
                    </Pressable>

                    <Text style={[styles.sectionTitle, styles.sectionSpacing]}>
                        {t('Redeem code')}
                    </Text>
                    <View
                        ref={redeemRowRef}
                        collapsable={false}
                        testID="shop-redeem-row"
                        style={styles.redeemRow}
                    >
                        <TextInput
                            accessibilityLabel={t('Redeem code')}
                            autoCapitalize="none"
                            onChangeText={setCode}
                            onFocus={ensureFocusedInputVisible}
                            placeholder={t('Enter a code')}
                            placeholderTextColor={colors.textMuted}
                            style={styles.codeInput}
                            value={code}
                        />
                        <Pressable
                            accessibilityLabel={t('Redeem')}
                            accessibilityRole="button"
                            disabled={!code.trim() || shopMutation.isPending}
                            onPress={() =>
                                handleShopOperation({
                                    type: 'redeem',
                                    value: code.trim().toUpperCase(),
                                })
                            }
                            style={styles.redeemButton}
                        >
                            <Text style={styles.backText}>{t('Redeem')}</Text>
                        </Pressable>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    )
}

const styles = StyleSheet.create({
    root: { backgroundColor: colors.onboardingBackground, flex: 1 },
    header: { paddingHorizontal: spacing.lg },
    back: { justifyContent: 'center', minHeight: spacing.touchTarget },
    backText: {
        color: colors.onboardingMuted,
        fontFamily: typography.semiboldFontFamily,
        fontSize: typography.body.fontSize,
    },
    scroll: { flex: 1 },
    content: { paddingHorizontal: spacing.lg },
    titleRow: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: spacing.lg,
    },
    sectionTitle: {
        color: colors.text,
        fontFamily: typography.fontFamily,
        fontSize: typography.heading.fontSize,
    },
    sectionSpacing: { marginTop: spacing.xl * 1.5, marginBottom: spacing.lg },
    dustRow: { alignItems: 'center', flexDirection: 'row' },
    dustText: {
        color: colors.shopDust,
        fontFamily: typography.semiboldFontFamily,
        fontSize: typography.heading.fontSize,
    },
    bundle: { borderRadius: spacing.sm },
    carousel: { overflow: 'hidden' },
    mascotSlot: { position: 'absolute', top: 0, zIndex: 1 },
    selectedMascotSlot: { zIndex: 2 },
    mascotButton: { width: '100%', height: '100%' },
    mascotName: {
        fontSize: 58,
        includeFontPadding: false,
        minHeight: 78,
        textAlign: 'center',
    },
    description: {
        fontFamily: typography.fontFamily,
        fontSize: typography.heading.fontSize,
        lineHeight: 34,
        marginTop: spacing.lg,
    },
    buyButton: {
        alignItems: 'center',
        borderColor: colors.shopDust,
        borderRadius: spacing.xxs,
        borderWidth: 2,
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: spacing.lg,
        minHeight: spacing.touchTarget,
    },
    buyText: {
        color: colors.shopDust,
        fontFamily: typography.semiboldFontFamily,
        fontSize: typography.body.fontSize,
    },
    plan: { overflow: 'hidden' },
    redeemRow: {
        alignItems: 'center',
        borderBottomColor: colors.onboardingMuted,
        borderBottomWidth: spacing.xxs,
        flexDirection: 'row',
    },
    codeInput: {
        color: colors.text,
        flex: 1,
        fontFamily: typography.fontFamily,
        fontSize: typography.body.fontSize,
        minHeight: spacing.touchTarget,
    },
    redeemButton: { padding: spacing.sm },
})
