import LottieView from 'lottie-react-native'
import { ArrowFatLinesRight, CheckFat, List } from 'phosphor-react-native'
import { useEffect, useRef, useState } from 'react'
import {
    Animated,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
    useWindowDimensions,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { BottomSheetLayout } from '../../components/BottomSheetLayout'
import { MascotNameBadge } from '../../components/MascotNameBadge'
import { StarBackground } from '../../components/StarBackground/StarBackground'
import type { User } from '../../database'
import { colors } from '../../styles/colors'
import { getResponsiveScale } from '../../styles/responsive'
import { spacing } from '../../styles/spacing'
import { typography } from '../../styles/typography'
import { useStartYourDayViewModel } from './useStartYourDayViewModel'
import { useTranslation } from '../../localization/useTranslation'

type StartYourDayScreenProps = {
    currentUser: User
    dayNumber: number
    onMenuPress: () => void
    onContinue?: () => void
}

const maxVisibleFocusGroups = 3

export const StartYourDayScreen = ({
    currentUser,
    dayNumber,
    onMenuPress,
    onContinue,
}: StartYourDayScreenProps) => {
    const { t } = useTranslation()
    const { width, height } = useWindowDimensions()
    const { top, bottom } = useSafeAreaInsets()
    const scale = getResponsiveScale(width)
    const isPortrait = height >= width
    const [isHabitSheetVisible, setIsHabitSheetVisible] = useState(false)
    const continueBlink = useRef(new Animated.Value(1)).current
    useEffect(() => {
        const blinkAnimation = Animated.loop(
            Animated.sequence([
                Animated.timing(continueBlink, {
                    toValue: 0,
                    duration: 0,
                    useNativeDriver: true,
                }),
                Animated.delay(600),
                Animated.timing(continueBlink, {
                    toValue: 1,
                    duration: 0,
                    useNativeDriver: true,
                }),
                Animated.delay(600),
            ]),
        )
        blinkAnimation.start()
        return () => blinkAnimation.stop()
    }, [continueBlink])
    const {
        groups,
        selectedIds,
        selectedGroups,
        status,
        isSavingSelection,
        saveError,
        toggleHabit,
        saveSelection,
        retry,
    } = useStartYourDayViewModel(currentUser.id)
    const handleContinue = async () => {
        if (await saveSelection()) onContinue?.()
    }
    const selectedHabitsListHeight =
        Math.min(selectedGroups.length, maxVisibleFocusGroups) *
        (typography.body.lineHeight + spacing.sm)
    // Match the reference's proportions while letting large text grow the flag.
    const sceneHeight = height - top - bottom
    const moonWidth = Math.min(width * 0.38, spacing.touchTarget * 5)
    const moonHeight = (moonWidth * 120) / 135

    return (
        <View style={styles.container}>
            <StarBackground />
            <View
                style={[styles.header, { top: top + spacing.xs }]}
                pointerEvents="box-none"
            >
                <Pressable
                    accessibilityLabel={t('Open menu')}
                    accessibilityRole="button"
                    hitSlop={spacing.xs}
                    onPress={onMenuPress}
                    style={styles.menuButton}
                >
                    <List color={colors.text} size={30 * scale} />
                </Pressable>
            </View>

            <ScrollView
                contentContainerStyle={[
                    styles.content,
                    { minHeight: height, paddingTop: top },
                ]}
                showsVerticalScrollIndicator={false}
            >
                <View
                    style={[
                        styles.hero,
                        {
                            minHeight: sceneHeight * 0.41,
                            paddingTop: sceneHeight * 0.055,
                            paddingBottom: spacing.xl,
                        },
                    ]}
                >
                    <MascotNameBadge
                        name={currentUser.mascotName || currentUser.name}
                        style={[styles.nameBadge, { top: sceneHeight * 0.025 }]}
                        testID="mascot-name-badge"
                    />
                    <LottieView
                        autoPlay
                        loop
                        resizeMode="contain"
                        source={
                            currentUser.mascotType === 'mars'
                                ? require('../../assets/animations/mars/mars-idle.json')
                                : currentUser.mascotType === 'venus'
                                ? require('../../assets/animations/venus/venus-idle.json')
                                : currentUser.mascotType === 'sun'
                                ? require('../../assets/animations/sun/sun-idle.json')
                                : require('../../assets/animations/moon/moon-idle-2.json')
                        }
                        style={{ height: moonHeight, width: moonWidth }}
                        testID="start-your-day-moon"
                    />
                    <Text
                        style={[
                            styles.title,
                            {
                                fontSize:
                                    typography.screenTitle.fontSize * scale,
                                marginTop: sceneHeight * 0.065,
                            },
                        ]}
                    >
                        {t('Start your day')}
                    </Text>
                    <Text style={styles.dayNumber}>
                        {t('Day n° {{dayNumber}}', { dayNumber })}
                    </Text>
                </View>

                <View
                    style={[
                        styles.focusArea,
                        {
                            minHeight: sceneHeight * (isPortrait ? 0.5 : 0.56),
                            paddingHorizontal: width * 0.045,
                            gap: width * 0.023,
                        },
                    ]}
                >
                    <View
                        accessible={false}
                        style={[styles.flagpole, { width: width * 0.023 }]}
                    />
                    <View
                        style={[
                            styles.focusCard,
                            {
                                marginTop: sceneHeight * 0.02,
                                minHeight: sceneHeight * 0.164,
                            },
                        ]}
                    >
                        <Text style={styles.focusTitle}>
                            {selectedGroups.length
                                ? t('Habits to focus today')
                                : t('Choose habits to focus today')}
                        </Text>
                        <ScrollView
                            nestedScrollEnabled
                            showsVerticalScrollIndicator={
                                selectedGroups.length > maxVisibleFocusGroups
                            }
                            style={[
                                styles.selectedHabitsList,
                                { height: selectedHabitsListHeight },
                            ]}
                            testID="selected-habits-list"
                        >
                            {selectedGroups.map(group => (
                                <Text
                                    ellipsizeMode="tail"
                                    key={group.id}
                                    numberOfLines={1}
                                    style={styles.selectedHabits}
                                    testID={`selected-habits-${group.id}`}
                                >
                                    {group.labels.join(' - ')}
                                </Text>
                            ))}
                        </ScrollView>
                        {saveError ? (
                            <Text
                                accessibilityLiveRegion="polite"
                                style={styles.saveError}
                            >
                                {saveError}
                            </Text>
                        ) : null}
                        <Pressable
                            accessibilityRole="button"
                            onPress={() => setIsHabitSheetVisible(true)}
                            style={styles.addButton}
                            testID="open-habit-picker"
                        >
                            <Text style={styles.addText}>{t('Add')}</Text>
                        </Pressable>
                    </View>
                </View>
                <View
                    accessible={false}
                    style={[
                        styles.grass,
                        { height: sceneHeight * 0.02 + bottom },
                    ]}
                />
            </ScrollView>

            <Pressable
                accessibilityRole="button"
                accessibilityState={{
                    disabled: isSavingSelection || status !== 'success',
                }}
                disabled={isSavingSelection || status !== 'success'}
                onPress={handleContinue}
                style={[styles.continueButton, { bottom: bottom + spacing.md }]}
                testID="continue-focus-selection"
            >
                <Animated.View
                    style={[styles.continueContent, { opacity: continueBlink }]}
                >
                    <Animated.Text style={styles.continueText}>
                        {isSavingSelection ? t('Saving…') : t('Continue')}
                    </Animated.Text>
                    <ArrowFatLinesRight
                        color={colors.white}
                        size={22}
                        weight="bold"
                    />
                </Animated.View>
            </Pressable>

            <BottomSheetLayout
                closeAccessibilityLabel={t('Close add habits modal')}
                heightMode="max"
                heightRatio={0.5}
                isVisible={isHabitSheetVisible}
                onClose={() => setIsHabitSheetVisible(false)}
                title={t('Add habits')}
            >
                <ScrollView
                    contentContainerStyle={styles.habitOptions}
                    showsVerticalScrollIndicator={false}
                >
                    {status === 'loading' ? (
                        <Text style={styles.habitOptionText}>
                            {t('Loading habits…')}
                        </Text>
                    ) : null}
                    {status === 'error' ? (
                        <View>
                            <Text
                                accessibilityLiveRegion="polite"
                                style={styles.habitOptionText}
                            >
                                {t('Unable to load habits. Please try again.')}
                            </Text>
                            <Pressable
                                accessibilityRole="button"
                                onPress={retry}
                                style={styles.addButton}
                            >
                                <Text style={styles.addText}>
                                    {t('Try again')}
                                </Text>
                            </Pressable>
                        </View>
                    ) : null}
                    {status === 'success' && groups.length === 0 ? (
                        <Text style={styles.habitOptionText}>
                            {t(
                                'Create a habit in Habits to choose your focus for today.',
                            )}
                        </Text>
                    ) : null}
                    {groups.map(group => (
                        <View
                            key={group.id}
                            className="overflow-hidden rounded-xl"
                        >
                            {group.entries.map(habit => {
                                const isSelected = selectedIds.includes(
                                    habit.id,
                                )
                                return (
                                    <Pressable
                                        accessibilityLabel={habit.label}
                                        accessibilityHint={
                                            habit.parentLabel
                                                ? t(
                                                      'Depends on {{parentLabel}}',
                                                      {
                                                          parentLabel:
                                                              habit.parentLabel,
                                                      },
                                                  )
                                                : undefined
                                        }
                                        accessibilityRole="checkbox"
                                        accessibilityState={{
                                            checked: isSelected,
                                            disabled: isSavingSelection,
                                        }}
                                        disabled={isSavingSelection}
                                        key={habit.id}
                                        onPress={() => toggleHabit(habit.id)}
                                        style={[
                                            styles.habitOption,
                                            {
                                                paddingLeft:
                                                    spacing.md +
                                                    Math.min(habit.depth, 4) *
                                                        spacing.lg,
                                            },
                                            isSelected
                                                ? habit.depth > 0
                                                    ? styles.selectedChildOption
                                                    : styles.selectedHabitOption
                                                : null,
                                        ]}
                                        testID={`focus-habit-${habit.id}`}
                                    >
                                        <Text
                                            style={[
                                                styles.habitOptionText,
                                                isSelected
                                                    ? styles.selectedHabitOptionText
                                                    : null,
                                            ]}
                                        >
                                            {habit.depth > 0 ? (
                                                <Text
                                                    style={styles.habitBranch}
                                                    testID={`focus-habit-branch-${habit.id}`}
                                                >
                                                    {habit.isLastChild
                                                        ? '└── '
                                                        : '├── '}
                                                </Text>
                                            ) : null}
                                            {habit.label}
                                        </Text>
                                        {isSelected ? (
                                            <CheckFat
                                                color={colors.white}
                                                size={16}
                                                weight="bold"
                                            />
                                        ) : null}
                                    </Pressable>
                                )
                            })}
                        </View>
                    ))}
                </ScrollView>
            </BottomSheetLayout>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.onboardingBackground,
        flex: 1,
    },
    header: {
        position: 'absolute',
        zIndex: 1,
        left: spacing.md,
        alignItems: 'center',
        flexDirection: 'row',
    },
    menuButton: {
        alignItems: 'center',
        height: spacing.touchTarget,
        justifyContent: 'center',
        width: spacing.touchTarget,
    },
    nameBadge: {
        position: 'absolute',
        left: '64%',
        maxWidth: '30%',
    },
    content: {
        flexGrow: 1,
    },
    hero: {
        alignItems: 'center',
        paddingHorizontal: spacing.md,
    },
    title: {
        ...typography.screenTitle,
        color: colors.text,
        fontFamily: typography.fontFamily,
        textAlign: 'center',
    },
    dayNumber: {
        ...typography.screenSubtitle,
        color: colors.text,
        fontFamily: typography.fontFamily,
        marginTop: spacing.md,
    },
    focusArea: {
        flexGrow: 1,
        flexDirection: 'row',
    },
    flagpole: {
        backgroundColor: colors.white,
        borderTopLeftRadius: spacing.md,
        borderTopRightRadius: spacing.md,
        alignSelf: 'stretch',
    },
    grass: {
        backgroundColor: colors.startYourDayGrass,
        width: '100%',
    },
    focusCard: {
        backgroundColor: colors.onboardingSurface,
        borderRadius: spacing.sm,
        alignSelf: 'flex-start',
        flex: 1,
        paddingHorizontal: spacing.sm,
        paddingTop: spacing.md,
        paddingBottom: spacing.xs,
    },
    focusTitle: {
        ...typography.bodyStrong,
        color: colors.text,
        fontFamily: typography.fontFamily,
        fontSize: 16,
        marginBottom: spacing.md,
    },
    selectedHabitsList: { flexGrow: 0, flexShrink: 0 },
    selectedHabits: {
        ...typography.body,
        color: colors.text,
        fontFamily: typography.fontFamily,
        fontSize: 12,
        marginBottom: spacing.sm,
    },
    addButton: {
        alignSelf: 'flex-start',
        justifyContent: 'center',
        marginTop: spacing.xs,
        minHeight: spacing.touchTarget,
        minWidth: spacing.touchTarget,
    },
    addText: {
        ...typography.body,
        color: colors.onboardingPurple,
        fontFamily: typography.fontFamily,
    },
    saveError: {
        ...typography.caption,
        color: colors.danger,
        fontFamily: typography.fontFamily,
        marginBottom: spacing.sm,
    },
    continueButton: {
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: spacing.touchTarget,
        minWidth: spacing.touchTarget,
        position: 'absolute',
        right: spacing.md,
        zIndex: 2,
    },
    continueText: {
        ...typography.bodyStrong,
        color: colors.white,
        fontFamily: typography.fontFamily,
    },
    continueContent: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: spacing.xs,
    },
    habitOptions: { gap: spacing.sm, paddingBottom: spacing.lg },
    habitOption: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        minHeight: spacing.touchTarget,
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.md,
    },
    selectedHabitOption: { backgroundColor: colors.accent },
    selectedChildOption: { backgroundColor: colors.onboardingPurple },
    habitBranch: {
        color: colors.white,
        fontFamily: typography.fontFamily,
        fontWeight: '700',
    },
    habitOptionText: {
        ...typography.body,
        color: colors.text,
        fontFamily: typography.fontFamily,
        flexShrink: 1,
    },
    selectedHabitOptionText: { fontWeight: typography.bodyStrong.fontWeight },
})
