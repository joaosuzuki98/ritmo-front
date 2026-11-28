import { FlatList, TextInput } from 'react-native'
import { act, create } from 'react-test-renderer'
import type { ReactTestRenderer } from 'react-test-renderer'

import type { User } from '../../../src/database'
import { BottomSheetLayout } from '../../../src/components/BottomSheetLayout'
import { FriendsModal } from '../../../src/screens/Profile/components/FriendsModal'
import { ProfileScreen } from '../../../src/screens/Profile/ProfileScreen'

jest.mock('phosphor-react-native', () => {
    const { View } = require('react-native')
    return {
        Fire: View,
        Lightning: View,
        MagnifyingGlass: View,
        PencilSimple: View,
        Stack: View,
        Trophy: View,
        List: View,
    }
})

jest.mock('../../../src/components/BottomSheetLayout', () => ({
    BottomSheetLayout: ({ children }: { children: React.ReactNode }) =>
        children,
}))

jest.mock('../../../src/localization/useTranslation', () => ({
    useTranslation: () => ({ t: (text: string) => text }),
}))

describe('ProfileScreen', () => {
    let renderer: ReactTestRenderer

    afterEach(() => {
        act(() => renderer?.unmount())
    })

    it('opens the friends list from the profile', () => {
        act(() => {
            renderer = create(
                <ProfileScreen
                    currentUser={{ name: 'User', totalPoints: 27 } as User}
                    onMenuPress={jest.fn()}
                    totalAccessDays={7}
                />,
            )
        })
        expect(renderer.root.findByType(FriendsModal).props.isVisible).toBe(
            false,
        )

        act(() => {
            renderer.root
                .findByProps({
                    accessibilityLabel: 'Friends: View all',
                })
                .props.onPress()
        })

        expect(renderer.root.findByType(FriendsModal).props.isVisible).toBe(
            true,
        )
    })

    it('filters friends ignoring case and @, and clears the search on close', () => {
        const onClose = jest.fn()
        act(() => {
            renderer = create(<FriendsModal isVisible onClose={onClose} />)
        })
        expect(renderer.root.findByType(FlatList).props.data).toHaveLength(10)

        act(() => {
            renderer.root.findByType(TextInput).props.onChangeText(' @STEL ')
        })
        expect(renderer.root.findByType(FlatList).props.data).toEqual([
            expect.objectContaining({ handle: '@stella' }),
        ])

        act(() => {
            renderer.root.findByType(TextInput).props.onChangeText('not found')
        })
        expect(renderer.root.findByType(FlatList).props.data).toHaveLength(0)

        act(() => {
            renderer.root.findByType(BottomSheetLayout).props.onClose()
        })
        expect(onClose).toHaveBeenCalledTimes(1)
        expect(renderer.root.findByType(TextInput).props.value).toBe('')
    })
})
