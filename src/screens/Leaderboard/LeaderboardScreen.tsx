import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import TroposphereLeague from '../../assets/images/leagues/troposphere-league.svg'
import MarsMascot from '../../assets/images/mascot/mars/mars-mascot.svg'
import MoonMascot from '../../assets/images/mascot/moon/default-mascot.svg'
import SunMascot from '../../assets/images/mascot/sun/sun-mascot.svg'
import { StarBackground } from '../../components/StarBackground'
import { TopBar } from '../../components/TopBar'
import type { User } from '../../database'
import { useTranslation } from '../../localization/useTranslation'
import { colors } from '../../styles/colors'
import { spacing } from '../../styles/spacing'
import { typography } from '../../styles/typography'

type LeaderboardScreenProps = {
    currentUser: User
    totalAccessDays: number
    onMenuPress: () => void
    onProfilePress: () => void
    onBack: () => void
}

const mockLeaderboard = [
    { id: 'current', name: '', points: 100, mascot: MoonMascot },
    { id: 'other', name: 'Outro teste', points: 99, mascot: MoonMascot },
    { id: 'fulano', name: 'Fulano', points: 98, mascot: MarsMascot },
    { id: 'siclano', name: 'Siclano', points: 97, mascot: SunMascot },
    { id: 'beltrano', name: 'Beltrano', points: 50, mascot: SunMascot },
]

const medalStyles = [
    {
        backgroundColor: colors.leaderboardGold,
        borderColor: colors.leaderboardGoldBorder,
        borderWidth: spacing.xxs,
    },
    {
        backgroundColor: colors.leaderboardSilver,
        borderColor: colors.leaderboardSilverBorder,
        borderWidth: spacing.xxs,
    },
    {
        backgroundColor: colors.leaderboardBronze,
        borderColor: colors.leaderboardBronzeBorder,
        borderWidth: spacing.xxs,
    },
]

export const LeaderboardScreen = ({
    currentUser,
    totalAccessDays,
    onMenuPress,
    onProfilePress,
    onBack,
}: LeaderboardScreenProps) => {
    const { t } = useTranslation()
    const { bottom } = useSafeAreaInsets()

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
            <ScrollView
                contentContainerStyle={[
                    styles.content,
                    { paddingBottom: bottom + spacing.xl },
                ]}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.league}>
                    <TroposphereLeague width={92} height={103} />
                    <Text style={styles.leagueIntro}>
                        {t('You are in the')}
                    </Text>
                    <Text style={styles.leagueName}>{t('Troposphere')}</Text>
                    <Text style={styles.leagueDescription}>
                        {t('Top 30 advance to the next stage')}
                    </Text>
                </View>
                <View style={styles.ranking}>
                    {mockLeaderboard.map((entry, index) => {
                        const Mascot = entry.mascot
                        return (
                            <View key={entry.id} style={styles.row}>
                                <View style={[styles.rank, medalStyles[index]]}>
                                    <Text
                                        style={[
                                            styles.rankText,
                                            index < 3 && styles.medalText,
                                        ]}
                                    >
                                        {index + 1}
                                    </Text>
                                </View>
                                <Mascot width={56} height={56} />
                                <Text numberOfLines={1} style={styles.name}>
                                    {index === 0
                                        ? currentUser.name
                                        : entry.name}
                                </Text>
                                <Text style={styles.points}>
                                    <Text style={styles.pointsValue}>
                                        {entry.points}
                                    </Text>{' '}
                                    XP
                                </Text>
                            </View>
                        )
                    })}
                </View>
            </ScrollView>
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
    content: { paddingHorizontal: spacing.md },
    league: {
        alignItems: 'center',
        paddingTop: spacing.md,
    },
    leagueIntro: {
        color: colors.text,
        fontFamily: typography.semiboldFontFamily,
        fontSize: typography.body.fontSize,
        marginTop: spacing.xl,
        textAlign: 'center',
    },
    leagueName: {
        color: colors.text,
        fontFamily: typography.semiboldFontFamily,
        fontSize: typography.title.fontSize,
        marginTop: spacing.xs,
        textAlign: 'center',
    },
    leagueDescription: {
        color: colors.onboardingMuted,
        fontFamily: typography.fontFamily,
        fontSize: typography.body.fontSize,
        marginTop: spacing.xs,
        textAlign: 'center',
    },
    ranking: { gap: spacing.lg, marginTop: spacing.xl * 2 },
    row: { alignItems: 'center', flexDirection: 'row', gap: spacing.sm },
    rank: {
        alignItems: 'center',
        borderRadius: spacing.xl,
        height: 36,
        justifyContent: 'center',
        width: 36,
    },
    rankText: {
        color: colors.onboardingMuted,
        fontFamily: typography.semiboldFontFamily,
        fontSize: typography.heading.fontSize,
    },
    medalText: { color: colors.white },
    name: {
        color: colors.text,
        flex: 1,
        fontFamily: typography.semiboldFontFamily,
        fontSize: typography.body.fontSize,
    },
    points: {
        color: colors.text,
        fontFamily: typography.fontFamily,
        fontSize: typography.body.fontSize,
    },
    pointsValue: {
        color: colors.onboardingPurple,
        fontFamily: typography.semiboldFontFamily,
    },
})
