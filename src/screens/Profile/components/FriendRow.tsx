import { Text, View } from 'react-native'

import MoonMascot from '../../../assets/images/mascot/moon/default-mascot.svg'
import MarsMascot from '../../../assets/images/mascot/mars/mars-mascot.svg'
import SunMascot from '../../../assets/images/mascot/sun/sun-mascot.svg'
import { useTranslation } from '../../../localization/useTranslation'
import type { ProfileFriend } from '../profileMock'
import { profileScreenStyles as styles } from '../ProfileScreen.styles'

type FriendRowProps = {
    friend: ProfileFriend
}

export const FriendRow = ({ friend }: FriendRowProps) => {
    const { t } = useTranslation()
    const Mascot =
        friend.mascot === 'mars'
            ? MarsMascot
            : friend.mascot === 'sun'
            ? SunMascot
            : MoonMascot

    return (
        <View style={styles.friendRow}>
            <Mascot width={36} height={36} />
            <Text style={styles.friendHandle}>{friend.handle}</Text>
            <Text style={styles.friendHabits}>
                <Text style={styles.accentText}>{friend.habits}</Text>{' '}
                {t('habits')}
            </Text>
        </View>
    )
}
