import { useEffect, useState } from 'react'
import {
    Pressable,
    ScrollView,
    Text,
    View,
    useWindowDimensions,
} from 'react-native'
import {
    ArrowsClockwise,
    Fire,
    Lightning,
    PencilSimple,
    Stack,
    Trophy,
} from 'phosphor-react-native'

import { Mascot } from '../../components/Mascot'
import { FormActionButton } from '../../components/FormActionButton'
import { MascotNameBadge } from '../../components/MascotNameBadge'
import { ScreenLayout } from '../../components/ScreenLayout'
import { ScreenSubtitle } from '../../components/ScreenSubtitle'
import type { User } from '../../database'
import { useTranslation } from '../../localization/useTranslation'
import { colors } from '../../styles/colors'
import { spacing } from '../../styles/spacing'
import { useFriendsQuery } from '../../queries/useFriendsQuery'
import type { Friend } from '../../services/endpoints/friends'
import { FriendRow } from './components/FriendRow'
import { FriendsModal } from './components/FriendsModal'
import { EditHandleModal } from './components/EditHandleModal'
import { AddFriendModal } from './components/AddFriendModal'
import { EditMascotModal } from './components/EditMascotModal'
import { useProfileStatsViewModel } from './useProfileStatsViewModel'
import {
    profileOverviewIconSize,
    profileScreenStyles as styles,
} from './ProfileScreen.styles'

type ProfileScreenProps = {
    currentUser: User
    totalAccessDays: number
    onMenuPress: () => void
    onOpenUserProfile: (user: Friend) => void
}

export const ProfileScreen = ({
    currentUser,
    totalAccessDays,
    onMenuPress,
    onOpenUserProfile,
}: ProfileScreenProps) => {
    const { t } = useTranslation()
    const { width } = useWindowDimensions()
    const mascotBadgeWidth = Math.max(0, (width - 140) / 2 - spacing.lg)
    const [isFriendsVisible, setIsFriendsVisible] = useState(false)
    const [isEditVisible, setIsEditVisible] = useState(false)
    const [isAddFriendVisible, setIsAddFriendVisible] = useState(false)
    const [isMascotVisible, setIsMascotVisible] = useState(false)
    const { friends, invitations, send, decide } = useFriendsQuery(
        currentUser.id,
    )
    const stats = useProfileStatsViewModel(currentUser.id)
    const [identity, setIdentity] = useState(() => ({
        name: currentUser.name,
        handle: currentUser.handle,
        totalPoints: currentUser.totalPoints,
    }))
    useEffect(() => {
        setIdentity({
            name: currentUser.name,
            handle: currentUser.handle,
            totalPoints: currentUser.totalPoints,
        })
        const subscription = currentUser.observe().subscribe(user => {
            setIdentity({
                name: user.name,
                handle: user.handle,
                totalPoints: user.totalPoints,
            })
        })
        return () => subscription.unsubscribe()
    }, [currentUser])
    const counts = [
        { label: 'Habits', value: stats.habitCount ?? '—' },
        { label: 'TODOs', value: stats.todoCount ?? '—' },
        { label: 'Events', value: stats.eventCount ?? '—' },
        { label: 'Tasks', value: stats.taskCount ?? '—' },
        { label: 'Friends', value: friends.data?.length ?? '—' },
    ]
    const overview = [
        {
            label: 'Days streak',
            value: stats.dayStreak ?? '—',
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
            value: stats.completedHabits ?? '—',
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
            value: identity.totalPoints,
            icon: (
                <Lightning
                    color={colors.accent}
                    size={profileOverviewIconSize}
                    weight="fill"
                />
            ),
        },
    ]

    return (
        <ScreenLayout
            onMenuPress={onMenuPress}
            onProfilePress={() => undefined}
            subtitle={
                <ScreenSubtitle>{t('Your personal space')}</ScreenSubtitle>
            }
            title={t('Profile')}
            totalAccessDays={totalAccessDays}
            totalPoints={identity.totalPoints}
            userName={identity.name}
        >
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.identity}>
                    <View style={styles.avatarContainer}>
                        <Mascot
                            type={currentUser.mascotType}
                            width={140}
                            height={140}
                        />
                        <Pressable
                            accessibilityRole="button"
                            accessibilityLabel={t('Edit mascot')}
                            onPress={() => setIsMascotVisible(true)}
                            style={styles.mascotEditButton}
                        >
                            <ArrowsClockwise
                                color={colors.onboardingPurple}
                                size={28}
                            />
                        </Pressable>
                        <View
                            testID="profile-mascot-badge-container"
                            style={[
                                styles.badgeContainer,
                                {
                                    right: -mascotBadgeWidth,
                                    width: mascotBadgeWidth,
                                },
                            ]}
                        >
                            <MascotNameBadge
                                name={
                                    currentUser.mascotName || currentUser.name
                                }
                                style={styles.badge}
                            />
                        </View>
                    </View>
                    <View style={styles.identityText}>
                        <Text style={styles.name}>{identity.name}</Text>
                        <Text style={styles.handle}>
                            {identity.handle
                                ? `@${identity.handle}`
                                : t('Sync to load username')}
                        </Text>
                        <Pressable
                            accessibilityRole="button"
                            accessibilityLabel={t('Edit profile')}
                            onPress={() => setIsEditVisible(true)}
                            hitSlop={10}
                            style={styles.editIcon}
                            testID="profile-edit-icon"
                        >
                            <PencilSimple
                                color={colors.onboardingPurple}
                                size={18}
                            />
                        </Pressable>
                    </View>
                </View>
                <View style={styles.counts}>
                    {counts.map(count => (
                        <View key={count.label} style={styles.count}>
                            <Text style={styles.countValue}>{count.value}</Text>
                            <Text
                                adjustsFontSizeToFit
                                numberOfLines={1}
                                style={styles.countLabel}
                            >
                                {t(count.label)}
                            </Text>
                        </View>
                    ))}
                </View>

                <View style={styles.actions}>
                    <FormActionButton
                        containerStyle={styles.action}
                        disabled
                        onPress={() => undefined}
                        surfaceStyle={styles.outlineButton}
                        title={t('View statistics')}
                    />
                    <FormActionButton
                        containerStyle={styles.action}
                        onPress={() => setIsAddFriendVisible(true)}
                        title={t('Add a friend')}
                    />
                </View>

                <Text style={styles.sectionTitle}>{t('Overview')}</Text>
                <View style={styles.overview}>
                    {overview.map(item => (
                        <View key={item.label} style={styles.overviewItem}>
                            <View style={styles.overviewMain}>
                                {item.icon}
                                <Text
                                    numberOfLines={1}
                                    adjustsFontSizeToFit
                                    style={styles.overviewValue}
                                >
                                    {item.value}
                                </Text>
                            </View>
                            <Text style={styles.overviewLabel}>
                                {t(item.label)}
                            </Text>
                        </View>
                    ))}
                </View>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>{t('Friends')}</Text>
                    <Pressable
                        accessibilityLabel={`${t('Friends')}: ${t('View all')}`}
                        accessibilityRole="button"
                        disabled={!friends.data}
                        onPress={() => setIsFriendsVisible(true)}
                        style={styles.viewAll}
                    >
                        <Text style={styles.link}>{t('View all')}</Text>
                    </Pressable>
                </View>
                {friends.isLoading ? (
                    <Text style={styles.empty}>{t('Loading friends...')}</Text>
                ) : null}
                {friends.isError ? (
                    <Pressable
                        accessibilityRole="button"
                        onPress={() => friends.refetch()}
                    >
                        <Text style={styles.empty}>
                            {t(
                                'Could not load friends. Connect and try again.',
                            )}
                        </Text>
                        <Text style={styles.link}>{t('Try again')}</Text>
                    </Pressable>
                ) : null}
                {friends.isSuccess && friends.data.length === 0 ? (
                    <Text style={styles.empty}>{t('No friends yet.')}</Text>
                ) : null}
                {friends.data?.slice(0, 5).map(friend => (
                    <FriendRow
                        friend={friend}
                        key={friend.id}
                        onPress={onOpenUserProfile}
                    />
                ))}

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>
                        {t('Friend invitations')}
                    </Text>
                </View>
                {invitations.isLoading ? (
                    <Text style={styles.empty}>
                        {t('Loading invitations...')}
                    </Text>
                ) : null}
                {invitations.isError ? (
                    <Pressable
                        accessibilityRole="button"
                        onPress={() => invitations.refetch()}
                    >
                        <Text style={styles.empty}>
                            {t(
                                'Could not load invitations. Connect and try again.',
                            )}
                        </Text>
                        <Text style={styles.link}>{t('Try again')}</Text>
                    </Pressable>
                ) : null}
                {invitations.isSuccess && invitations.data.length === 0 ? (
                    <Text style={styles.empty}>
                        {t('No pending invitations.')}
                    </Text>
                ) : null}
                {invitations.data?.map(invitation => (
                    <View key={invitation.id}>
                        <FriendRow
                            friend={invitation.sender}
                            onPress={onOpenUserProfile}
                        />
                        <View style={styles.invitationActions}>
                            <Pressable
                                accessibilityRole="button"
                                accessibilityLabel={`${t(
                                    'Accept invitation from',
                                )} @${invitation.sender.handle}`}
                                disabled={decide.isPending}
                                onPress={() =>
                                    decide.mutate({
                                        id: invitation.id,
                                        decision: 'accept',
                                    })
                                }
                                style={styles.invitationButton}
                            >
                                <Text style={styles.link}>{t('Accept')}</Text>
                            </Pressable>
                            <Pressable
                                accessibilityRole="button"
                                accessibilityLabel={`${t(
                                    'Decline invitation from',
                                )} @${invitation.sender.handle}`}
                                disabled={decide.isPending}
                                onPress={() =>
                                    decide.mutate({
                                        id: invitation.id,
                                        decision: 'reject',
                                    })
                                }
                                style={styles.invitationButton}
                            >
                                <Text style={styles.link}>{t('Decline')}</Text>
                            </Pressable>
                        </View>
                    </View>
                ))}
                {decide.isError ? (
                    <Text style={styles.editError}>
                        {t('Could not answer invitation. Try again.')}
                    </Text>
                ) : null}

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>{t('Achievements')}</Text>
                    <Text style={styles.link}>{t('View all')}</Text>
                </View>
                <Text style={styles.comingSoon}>{t('Coming soon')}</Text>
            </ScrollView>
            <FriendsModal
                isVisible={isFriendsVisible}
                onClose={() => setIsFriendsVisible(false)}
                friends={friends.data ?? []}
                onSelectFriend={friend => {
                    setIsFriendsVisible(false)
                    onOpenUserProfile(friend)
                }}
            />
            {isAddFriendVisible && (
                <AddFriendModal
                    onClose={() => setIsAddFriendVisible(false)}
                    onSend={send.mutateAsync}
                />
            )}
            {isEditVisible && (
                <EditHandleModal
                    currentUser={currentUser}
                    onClose={() => setIsEditVisible(false)}
                />
            )}
            {isMascotVisible && (
                <EditMascotModal
                    currentUser={currentUser}
                    onClose={() => setIsMascotVisible(false)}
                />
            )}
        </ScreenLayout>
    )
}
