import { useState } from 'react'
import type { ReactNode } from 'react'
import { FlatList, Text, TextInput, View } from 'react-native'
import { MagnifyingGlass } from 'phosphor-react-native'

import { BottomSheetLayout } from '../../../components/BottomSheetLayout'
import { useTranslation } from '../../../localization/useTranslation'
import { colors } from '../../../styles/colors'
import type { Friend } from '../../../services/endpoints/friends'
import { profileScreenStyles as styles } from '../ProfileScreen.styles'
import { FriendRow } from './FriendRow'

type FriendsModalProps = {
    isVisible: boolean
    onClose: () => void
    friends: Friend[]
    onSelectFriend?: (friend: Friend) => void
    renderFriendAction?: (friend: Friend) => ReactNode
}

export const FriendsModal = ({
    isVisible,
    onClose,
    friends,
    onSelectFriend,
    renderFriendAction,
}: FriendsModalProps) => {
    const [search, setSearch] = useState('')
    const { t } = useTranslation()
    const query = search.trim().toLowerCase().replace(/^@/, '')
    const filteredFriends = friends.filter(friend =>
        friend.handle.toLowerCase().includes(query),
    )
    const handleClose = () => {
        setSearch('')
        onClose()
    }

    return (
        <BottomSheetLayout
            closeAccessibilityLabel={t('Close friends')}
            heightMode="fixed"
            isVisible={isVisible}
            onClose={handleClose}
            title={t('Friends')}
        >
            <View style={styles.search}>
                <MagnifyingGlass color={colors.textMuted} size={20} />
                <TextInput
                    accessibilityLabel={t('Search friends')}
                    autoCapitalize="none"
                    autoCorrect={false}
                    onChangeText={setSearch}
                    placeholder={t('Search friends')}
                    placeholderTextColor={colors.textMuted}
                    style={styles.searchInput}
                    value={search}
                />
            </View>
            <FlatList
                data={filteredFriends}
                keyboardShouldPersistTaps="handled"
                keyExtractor={friend => friend.id}
                ListEmptyComponent={
                    <Text style={styles.empty}>{t('No friends found')}</Text>
                }
                renderItem={({ item }) => (
                    <FriendRow
                        friend={item}
                        onPress={onSelectFriend}
                        action={renderFriendAction?.(item)}
                    />
                )}
                showsVerticalScrollIndicator={false}
            />
        </BottomSheetLayout>
    )
}
