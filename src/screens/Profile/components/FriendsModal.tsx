import { useState } from 'react'
import { FlatList, Text, TextInput, View } from 'react-native'
import { MagnifyingGlass } from 'phosphor-react-native'

import { BottomSheetLayout } from '../../../components/BottomSheetLayout'
import { useTranslation } from '../../../localization/useTranslation'
import { colors } from '../../../styles/colors'
import { profileFriends } from '../profileMock'
import { profileScreenStyles as styles } from '../ProfileScreen.styles'
import { FriendRow } from './FriendRow'

type FriendsModalProps = {
    isVisible: boolean
    onClose: () => void
}

export const FriendsModal = ({ isVisible, onClose }: FriendsModalProps) => {
    const [search, setSearch] = useState('')
    const { t } = useTranslation()
    const query = search.trim().toLowerCase().replace(/^@/, '')
    const friends = profileFriends.filter(friend =>
        friend.handle.slice(1).toLowerCase().includes(query),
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
                data={friends}
                keyboardShouldPersistTaps="handled"
                keyExtractor={friend => friend.id}
                ListEmptyComponent={
                    <Text style={styles.empty}>{t('No friends found')}</Text>
                }
                renderItem={({ item }) => <FriendRow friend={item} />}
                showsVerticalScrollIndicator={false}
            />
        </BottomSheetLayout>
    )
}
