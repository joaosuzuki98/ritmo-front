import { Pressable, Text, View } from 'react-native'
import type { ReactNode } from 'react'

import MoonMascot from '../../../assets/images/mascot/moon/default-mascot.svg'
import MarsMascot from '../../../assets/images/mascot/mars/mars-mascot.svg'
import SunMascot from '../../../assets/images/mascot/sun/sun-mascot.svg'
import type { Friend } from '../../../services/endpoints/friends'
import { profileScreenStyles as styles } from '../ProfileScreen.styles'

type FriendRowProps = {
    friend: Friend
    onPress?: (friend: Friend) => void
    action?: ReactNode
}

export const FriendRow = ({ friend, onPress, action }: FriendRowProps) => {
    const Mascot =
        friend.mascotType === 'mars'
            ? MarsMascot
            : friend.mascotType === 'sun'
            ? SunMascot
            : MoonMascot

    return (
        <View style={styles.friendRow}>
            <Pressable
                accessibilityRole={onPress ? 'button' : undefined}
                accessibilityLabel={
                    onPress ? `${friend.name} @${friend.handle}` : undefined
                }
                disabled={!onPress}
                onPress={() => onPress?.(friend)}
                style={styles.friendRowContent}
            >
                <Mascot width={36} height={36} />
                <View style={styles.friendIdentity}>
                    <Text style={styles.friendName}>{friend.name}</Text>
                    <Text style={styles.friendHandle}>@{friend.handle}</Text>
                </View>
            </Pressable>
            {action}
        </View>
    )
}
