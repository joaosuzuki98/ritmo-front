import { useState } from 'react'
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
    useWindowDimensions,
} from 'react-native'
import { Fire, Lightning, Stack, Trophy } from 'phosphor-react-native'
import axios from 'axios'

import MoonMascot from '../../assets/images/mascot/moon/default-mascot.svg'
import MarsMascot from '../../assets/images/mascot/mars/mars-mascot.svg'
import SunMascot from '../../assets/images/mascot/sun/sun-mascot.svg'
import VenusMascot from '../../assets/images/mascot/venus/venus-mascot.svg'
import { FormActionButton } from '../../components/FormActionButton'
import { MascotNameBadge } from '../../components/MascotNameBadge'
import { StarBackground } from '../../components/StarBackground'
import { TopBar } from '../../components/TopBar'
import type { User } from '../../database'
import { useTranslation } from '../../localization/useTranslation'
import { useFriendsQuery } from '../../queries/useFriendsQuery'
import { usePublicProfileQuery } from '../../queries/usePublicProfileQuery'
import { usePublicProfileFriendsQuery } from '../../queries/usePublicProfileFriendsQuery'
import type { Friend } from '../../services/endpoints/friends'
import { colors } from '../../styles/colors'
import { spacing } from '../../styles/spacing'
import { typography } from '../../styles/typography'
import {
    profileOverviewIconSize,
    profileScreenStyles as profileStyles,
} from '../Profile/ProfileScreen.styles'
import { FriendRow } from '../Profile/components/FriendRow'
import { FriendsModal } from '../Profile/components/FriendsModal'

type UserProfileScreenProps = {
    currentUser: User
    user: Friend
    totalAccessDays: number
    onMenuPress: () => void
    onBack: () => void
    onOpenUserProfile: (user: Friend) => void
}

export const UserProfileScreen = ({
    currentUser,
    user,
    totalAccessDays,
    onMenuPress,
    onBack,
    onOpenUserProfile,
}: UserProfileScreenProps) => {
    const { t } = useTranslation()
    const { friends, send } = useFriendsQuery(currentUser.id)
    const profile = usePublicProfileQuery(currentUser.id, user.id)
    const profileFriends = usePublicProfileFriendsQuery(currentUser.id, user.id)
    const { width } = useWindowDimensions()
    const mascotBadgeWidth = Math.max(0, (width - 140) / 2 - spacing.lg)
    const [sentHandle, setSentHandle] = useState('')
    const [isFriendsVisible, setIsFriendsVisible] = useState(false)
    const [sentFriendIds, setSentFriendIds] = useState<string[]>([])
    const [inviteErrors, setInviteErrors] = useState<Record<string, string>>({})
    const isFriend = friends.data?.some(friend => friend.id === user.id)
    const hasSentInvitation = sentHandle === user.handle
    const Mascot =
        (profile.data?.mascotType ?? user.mascotType) === 'mars'
            ? MarsMascot
            : (profile.data?.mascotType ?? user.mascotType) === 'sun'
            ? SunMascot
            : (profile.data?.mascotType ?? user.mascotType) === 'venus'
            ? VenusMascot
            : MoonMascot
    const overview = [
        {
            label: 'Days streak',
            value: profile.data?.dayStreak,
            icon: (
                <Fire
                    color={colors.dayCount}
                    size={profileOverviewIconSize}
                    weight="fill"
                />
            ),
        },
        {
            label: 'League',
            value: t('Troposphere'),
            icon: (
                <Trophy
                    color={colors.warning}
                    size={profileOverviewIconSize}
                    weight="fill"
                />
            ),
        },
        {
            label: 'Habits completed',
            value: profile.data?.completedHabits,
            icon: (
                <Stack
                    color={colors.profileHabits}
                    size={profileOverviewIconSize}
                    weight="fill"
                />
            ),
        },
        {
            label: 'Total XP',
            value: profile.data?.totalPoints,
            icon: (
                <Lightning
                    color={colors.accent}
                    size={profileOverviewIconSize}
                    weight="fill"
                />
            ),
        },
    ]

    const handleSendInvitation = () => {
        send.mutate(user.handle, {
            onSuccess: () => setSentHandle(user.handle),
        })
    }
    const handleSelectFriend = (friend: Friend) => {
        setIsFriendsVisible(false)
        onOpenUserProfile(friend)
    }
    const handleInviteFriend = (friend: Friend) => {
        setInviteErrors(current => ({ ...current, [friend.id]: '' }))
        send.mutate(friend.handle, {
            onSuccess: () =>
                setSentFriendIds(current => [...current, friend.id]),
            onError: error => {
                const status = axios.isAxiosError(error)
                    ? error.response?.status
                    : undefined
                setInviteErrors(current => ({
                    ...current,
                    [friend.id]:
                        status === 409
                            ? 'A friendship or invitation already exists.'
                            : 'Could not send invitation. Connect and try again.',
                }))
            },
        })
    }
    const renderFriendAction = (friend: Friend) => {
        if (
            !friends.data ||
            friend.id === currentUser.id ||
            friends.data.some(item => item.id === friend.id)
        )
            return null
        const isSent = sentFriendIds.includes(friend.id)
        return (
            <View style={styles.friendAction}>
                <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`${t('Add a friend')}: @${
                        friend.handle
                    }`}
                    accessibilityState={{ disabled: isSent || send.isPending }}
                    disabled={isSent || send.isPending}
                    onPress={() => handleInviteFriend(friend)}
                    style={styles.friendInvite}
                >
                    <Text style={profileStyles.link}>
                        {t(isSent ? 'Invitation sent.' : 'Add a friend')}
                    </Text>
                </Pressable>
                {inviteErrors[friend.id] ? (
                    <Text
                        accessibilityLiveRegion="polite"
                        style={profileStyles.editError}
                    >
                        {t(inviteErrors[friend.id])}
                    </Text>
                ) : null}
            </View>
        )
    }

    return (
        <View style={styles.root}>
            <StarBackground />
            <TopBar
                onMenuPress={onMenuPress}
                onProfilePress={onBack}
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
                contentContainerStyle={profileStyles.content}
                showsVerticalScrollIndicator={false}
            >
                <View style={profileStyles.identity}>
                    <View style={profileStyles.avatarContainer}>
                        <Mascot width={140} height={140} />
                        {profile.data?.mascotName ? (
                            <View
                                style={[
                                    profileStyles.badgeContainer,
                                    {
                                        right: -mascotBadgeWidth,
                                        width: mascotBadgeWidth,
                                    },
                                ]}
                            >
                                <MascotNameBadge
                                    name={profile.data.mascotName}
                                    style={profileStyles.badge}
                                />
                            </View>
                        ) : null}
                    </View>
                    <View style={profileStyles.identityText}>
                        <Text style={profileStyles.name}>
                            {profile.data?.name ?? user.name}
                        </Text>
                        <Text style={profileStyles.handle}>
                            @{profile.data?.handle ?? user.handle}
                        </Text>
                    </View>
                </View>
                {profile.isError ? (
                    <Pressable
                        accessibilityRole="button"
                        onPress={() => profile.refetch()}
                    >
                        <Text style={profileStyles.empty}>
                            {t(
                                'Could not load profile. Connect and try again.',
                            )}
                        </Text>
                        <Text style={profileStyles.link}>{t('Try again')}</Text>
                    </Pressable>
                ) : null}
                <View style={profileStyles.counts}>
                    {[
                        { label: 'Habits', value: profile.data?.habitCount },
                        { label: 'TODOs', value: profile.data?.todoCount },
                        { label: 'Events', value: profile.data?.eventCount },
                        { label: 'Tasks', value: profile.data?.taskCount },
                        { label: 'Friends', value: profile.data?.friendCount },
                    ].map(count => (
                        <View key={count.label} style={profileStyles.count}>
                            <Text style={profileStyles.countValue}>
                                {count.value ?? '—'}
                            </Text>
                            <Text
                                adjustsFontSizeToFit
                                numberOfLines={1}
                                style={profileStyles.countLabel}
                            >
                                {t(count.label)}
                            </Text>
                        </View>
                    ))}
                </View>
                <Text style={profileStyles.sectionTitle}>{t('Overview')}</Text>
                <View style={profileStyles.overview}>
                    {overview.map(item => (
                        <View
                            key={item.label}
                            style={profileStyles.overviewItem}
                        >
                            <View style={profileStyles.overviewMain}>
                                {item.icon}
                                <Text
                                    numberOfLines={1}
                                    adjustsFontSizeToFit
                                    style={profileStyles.overviewValue}
                                >
                                    {item.value ?? '—'}
                                </Text>
                            </View>
                            <Text style={profileStyles.overviewLabel}>
                                {t(item.label)}
                            </Text>
                        </View>
                    ))}
                </View>
                <View style={profileStyles.sectionHeader}>
                    <Text style={profileStyles.sectionTitle}>
                        {t('Friends')}
                    </Text>
                    <Pressable
                        accessibilityLabel={`${t('Friends')}: ${t('View all')}`}
                        accessibilityRole="button"
                        disabled={!profileFriends.data}
                        onPress={() => setIsFriendsVisible(true)}
                        style={profileStyles.viewAll}
                    >
                        <Text style={profileStyles.link}>{t('View all')}</Text>
                    </Pressable>
                </View>
                {profileFriends.isLoading ? (
                    <Text style={profileStyles.empty}>
                        {t('Loading friends...')}
                    </Text>
                ) : null}
                {profileFriends.isError ? (
                    <Pressable
                        accessibilityRole="button"
                        onPress={() => profileFriends.refetch()}
                    >
                        <Text style={profileStyles.empty}>
                            {t(
                                'Could not load friends. Connect and try again.',
                            )}
                        </Text>
                        <Text style={profileStyles.link}>{t('Try again')}</Text>
                    </Pressable>
                ) : null}
                {profileFriends.isSuccess &&
                profileFriends.data.length === 0 ? (
                    <Text style={profileStyles.empty}>
                        {t('No friends to show.')}
                    </Text>
                ) : null}
                {profileFriends.data?.slice(0, 5).map(friend => (
                    <FriendRow
                        key={friend.id}
                        friend={friend}
                        onPress={handleSelectFriend}
                        action={renderFriendAction(friend)}
                    />
                ))}
                <View style={profileStyles.sectionHeader}>
                    <Text style={profileStyles.sectionTitle}>
                        {t('Achievements')}
                    </Text>
                    <Text style={profileStyles.link}>{t('View all')}</Text>
                </View>
                <Text style={profileStyles.comingSoon}>{t('Coming soon')}</Text>
                {friends.isError && !friends.data ? (
                    <Pressable
                        accessibilityRole="button"
                        onPress={() => friends.refetch()}
                    >
                        <Text style={profileStyles.empty}>
                            {t(
                                'Could not load friends. Connect and try again.',
                            )}
                        </Text>
                        <Text style={profileStyles.link}>{t('Try again')}</Text>
                    </Pressable>
                ) : null}
                {friends.data && !isFriend && user.id !== currentUser.id ? (
                    <View style={styles.invite}>
                        <FormActionButton
                            disabled={
                                hasSentInvitation ||
                                (send.isPending &&
                                    send.variables !== user.handle)
                            }
                            isLoading={
                                send.isPending && send.variables === user.handle
                            }
                            onPress={handleSendInvitation}
                            title={t(
                                hasSentInvitation
                                    ? 'Invitation sent.'
                                    : 'Send invite to become friend',
                            )}
                        />
                        {send.isError &&
                        send.variables === user.handle &&
                        !hasSentInvitation ? (
                            <Text
                                accessibilityLiveRegion="polite"
                                style={profileStyles.editError}
                            >
                                {t(
                                    'Could not send invitation. Connect and try again.',
                                )}
                            </Text>
                        ) : null}
                    </View>
                ) : null}
            </ScrollView>
            <FriendsModal
                key={user.id}
                isVisible={isFriendsVisible}
                onClose={() => setIsFriendsVisible(false)}
                friends={profileFriends.data ?? []}
                onSelectFriend={handleSelectFriend}
                renderFriendAction={renderFriendAction}
            />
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
    invite: { gap: spacing.sm, marginTop: spacing.md },
    friendAction: { alignItems: 'flex-end', maxWidth: '45%' },
    friendInvite: {
        justifyContent: 'center',
        minHeight: spacing.touchTarget,
        paddingHorizontal: spacing.xs,
    },
})
