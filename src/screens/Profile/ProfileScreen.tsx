import { useEffect, useState } from 'react'
import {
    Pressable,
    ScrollView,
    Text,
    View,
    useWindowDimensions,
} from 'react-native'
import {
    Fire,
    Lightning,
    PencilSimple,
    Stack,
    Trophy,
} from 'phosphor-react-native'

import MoonMascot from '../../assets/images/mascot/moon/default-mascot.svg'
import { FormActionButton } from '../../components/FormActionButton'
import { MascotNameBadge } from '../../components/MascotNameBadge'
import { ScreenLayout } from '../../components/ScreenLayout'
import { ScreenSubtitle } from '../../components/ScreenSubtitle'
import type { User } from '../../database'
import { useTranslation } from '../../localization/useTranslation'
import { colors } from '../../styles/colors'
import { spacing } from '../../styles/spacing'
import { FriendRow } from './components/FriendRow'
import { FriendsModal } from './components/FriendsModal'
import { EditHandleModal } from './components/EditHandleModal'
import { profileFriends } from './profileMock'
import {
    profileOverviewIconSize,
    profileScreenStyles as styles,
} from './ProfileScreen.styles'

type ProfileScreenProps = {
    currentUser: User
    totalAccessDays: number
    onMenuPress: () => void
}

export const ProfileScreen = ({
    currentUser,
    totalAccessDays,
    onMenuPress,
}: ProfileScreenProps) => {
    const { t } = useTranslation()
    const { width } = useWindowDimensions()
    const mascotBadgeWidth = Math.max(0, (width - 140) / 2 - spacing.lg)
    const [isFriendsVisible, setIsFriendsVisible] = useState(false)
    const [isEditVisible, setIsEditVisible] = useState(false)
    const [identity, setIdentity] = useState(() => ({
        name: currentUser.name,
        handle: currentUser.handle,
    }))
    useEffect(() => {
        setIdentity({ name: currentUser.name, handle: currentUser.handle })
        const subscription = currentUser.observe().subscribe(user => {
            setIdentity({ name: user.name, handle: user.handle })
        })
        return () => subscription.unsubscribe()
    }, [currentUser])
    const counts = [
        { label: 'Habits', value: 10 },
        { label: 'TODOs', value: 10 },
        { label: 'Events', value: 10 },
        { label: 'Tasks', value: 10 },
        { label: 'Friends', value: profileFriends.length },
    ]
    const overview = [
        {
            label: 'Days streak',
            value: '300',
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
            value: t('Diamond'),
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
            value: '531',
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
            value: '14000',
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
            totalPoints={currentUser.totalPoints}
            userName={currentUser.name}
        >
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.identity}>
                    <View style={styles.avatarContainer}>
                        <MoonMascot width={140} height={140} />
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
                        disabled
                        onPress={() => undefined}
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
                        onPress={() => setIsFriendsVisible(true)}
                        style={styles.viewAll}
                    >
                        <Text style={styles.link}>{t('View all')}</Text>
                    </Pressable>
                </View>
                {profileFriends.slice(0, 5).map(friend => (
                    <FriendRow friend={friend} key={friend.id} />
                ))}

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>{t('Achievements')}</Text>
                    <Text style={styles.link}>{t('View all')}</Text>
                </View>
                <Text style={styles.comingSoon}>{t('Coming soon')}</Text>
            </ScrollView>
            <FriendsModal
                isVisible={isFriendsVisible}
                onClose={() => setIsFriendsVisible(false)}
            />
            {isEditVisible && (
                <EditHandleModal
                    currentUser={currentUser}
                    onClose={() => setIsEditVisible(false)}
                />
            )}
        </ScreenLayout>
    )
}
