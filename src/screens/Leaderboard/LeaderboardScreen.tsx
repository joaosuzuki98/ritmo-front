import { useState } from 'react'
import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import TroposphereLeague from '../../assets/images/leagues/troposphere-league.svg'
import MarsMascot from '../../assets/images/mascot/mars/mars-mascot.svg'
import MoonMascot from '../../assets/images/mascot/moon/default-mascot.svg'
import SunMascot from '../../assets/images/mascot/sun/sun-mascot.svg'
import VenusMascot from '../../assets/images/mascot/venus/venus-mascot.svg'
import { StarBackground } from '../../components/StarBackground'
import { TopBar } from '../../components/TopBar'
import type { User } from '../../database'
import { useTranslation } from '../../localization/useTranslation'
import { useLeaderboardQuery } from '../../queries/useLeaderboardQuery'
import type { LeaderboardEntry } from '../../services/endpoints/leaderboard'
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
    const [page, setPage] = useState(1)
    const ranking = useLeaderboardQuery(currentUser.id, page)
    const isLoading = ranking.isPending || ranking.isFetching
    const showRanking = !isLoading && !ranking.isError
    const rows = showRanking ? ranking.data?.data ?? [] : []
    const currentEntry = showRanking ? ranking.data?.currentUser : undefined
    const showCurrent =
        currentEntry && !rows.some(row => row.id === currentEntry.id)

    const renderEntry = (entry: LeaderboardEntry) => {
        const Mascot =
            entry.mascotType === 'mars'
                ? MarsMascot
                : entry.mascotType === 'sun'
                ? SunMascot
                : entry.mascotType === 'venus'
                ? VenusMascot
                : MoonMascot
        return (
            <View key={entry.id} style={styles.row}>
                <View style={[styles.rank, medalStyles[entry.position - 1]]}>
                    <Text
                        style={[
                            styles.rankText,
                            entry.position <= 3 && styles.medalText,
                        ]}
                    >
                        {entry.position}
                    </Text>
                </View>
                <Mascot width={56} height={56} />
                <Text numberOfLines={1} style={styles.name}>
                    {entry.name}
                </Text>
                <Text style={styles.points}>
                    <Text style={styles.pointsValue}>{entry.totalPoints}</Text>{' '}
                    XP
                </Text>
            </View>
        )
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
                    <Text style={styles.leagueTitle}>{t('Troposphere')}</Text>
                    <Text style={styles.leagueDescription}>
                        {t('Top 30 advance to the next stage')}
                    </Text>
                </View>
                <View style={styles.ranking}>
                    {isLoading && (
                        <View accessibilityRole="progressbar">
                            <ActivityIndicator
                                color={colors.onboardingPurple}
                            />
                            <Text style={styles.leagueDescription}>
                                {t('Syncing leaderboard')}
                            </Text>
                        </View>
                    )}
                    {!isLoading && ranking.isError && (
                        <>
                            <Text style={styles.leagueDescription}>
                                {t(
                                    'Could not load leaderboard. Connect and try again.',
                                )}
                            </Text>
                            <Pressable
                                accessibilityRole="button"
                                onPress={() => ranking.refetch()}
                            >
                                <Text style={styles.backText}>
                                    {t('Try again')}
                                </Text>
                            </Pressable>
                        </>
                    )}
                    {showRanking && rows.length === 0 && (
                        <Text style={styles.leagueDescription}>
                            {t('No ranking entries yet.')}
                        </Text>
                    )}
                    {rows.map(renderEntry)}
                    {showCurrent && currentEntry && (
                        <>
                            <Text style={styles.leagueDescription}>
                                {t('Your position')}
                            </Text>
                            {renderEntry(currentEntry)}
                        </>
                    )}
                    {showRanking &&
                        ranking.data &&
                        ranking.data.totalPages > 1 && (
                            <View style={styles.pagination}>
                                <Pressable
                                    accessibilityRole="button"
                                    disabled={page <= 1}
                                    onPress={() => setPage(page - 1)}
                                >
                                    <Text style={styles.backText}>
                                        {t('Previous')}
                                    </Text>
                                </Pressable>
                                <Text style={styles.points}>
                                    {page} / {ranking.data.totalPages}
                                </Text>
                                <Pressable
                                    accessibilityRole="button"
                                    disabled={page >= ranking.data.totalPages}
                                    onPress={() => setPage(page + 1)}
                                >
                                    <Text style={styles.backText}>
                                        {t('Next')}
                                    </Text>
                                </Pressable>
                            </View>
                        )}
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
    leagueDescription: {
        color: colors.onboardingMuted,
        fontFamily: typography.fontFamily,
        fontSize: typography.body.fontSize,
        marginTop: spacing.xs,
        textAlign: 'center',
    },
    leagueTitle: {
        color: colors.text,
        fontFamily: typography.semiboldFontFamily,
        fontSize: typography.title.fontSize,
        textAlign: 'center',
    },
    ranking: { gap: spacing.lg, marginTop: spacing.xl * 2 },
    row: { alignItems: 'center', flexDirection: 'row', gap: spacing.sm },
    pagination: { flexDirection: 'row', justifyContent: 'space-between' },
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
