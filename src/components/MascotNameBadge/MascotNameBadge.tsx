import { StyleSheet, Text, View } from 'react-native'
import type { StyleProp, ViewStyle } from 'react-native'

import { colors } from '../../styles/colors'
import { spacing } from '../../styles/spacing'
import { typography } from '../../styles/typography'

type MascotNameBadgeProps = {
    name: string
    style?: StyleProp<ViewStyle>
    testID?: string
}

export const MascotNameBadge = ({
    name,
    style,
    testID,
}: MascotNameBadgeProps) => (
    <View style={[styles.badge, style]} testID={testID}>
        <Text numberOfLines={1} style={styles.name}>
            {name}
        </Text>
    </View>
)

const styles = StyleSheet.create({
    badge: {
        alignItems: 'center',
        backgroundColor: colors.onboardingAction,
        borderRadius: spacing.xl,
        justifyContent: 'center',
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xxs,
    },
    name: {
        ...typography.caption,
        color: colors.text,
        fontFamily: typography.fontFamily,
    },
})
