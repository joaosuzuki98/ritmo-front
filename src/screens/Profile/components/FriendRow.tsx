import { Text, View } from 'react-native'

import MoonMascot from '../../../assets/images/mascot/moon/default-mascot.svg'
import MarsMascot from '../../../assets/images/mascot/mars/mars-mascot.svg'
import SunMascot from '../../../assets/images/mascot/sun/sun-mascot.svg'
import type { Friend } from '../../../services/endpoints/friends'
import { profileScreenStyles as styles } from '../ProfileScreen.styles'

type FriendRowProps = {
    friend: Friend
}

export const FriendRow = ({ friend }: FriendRowProps) => {
    const Mascot =
        friend.mascotType === 'mars'
            ? MarsMascot
            : friend.mascotType === 'sun'
            ? SunMascot
            : MoonMascot

    return (
        <View style={styles.friendRow}>
            <Mascot width={36} height={36} />
            <View style={styles.friendIdentity}>
                <Text style={styles.friendName}>{friend.name}</Text>
                <Text style={styles.friendHandle}>@{friend.handle}</Text>
            </View>
        </View>
    )
}
