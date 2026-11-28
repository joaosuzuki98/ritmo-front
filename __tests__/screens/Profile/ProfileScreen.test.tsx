import { FlatList, StyleSheet, TextInput } from 'react-native'
import { act, create } from 'react-test-renderer'
import type { ReactTestRenderer } from 'react-test-renderer'

import type { User } from '../../../src/database'
import { BottomSheetLayout } from '../../../src/components/BottomSheetLayout'
import { MascotNameBadge } from '../../../src/components/MascotNameBadge'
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
jest.mock('../../../src/database/sync/synchronize', () => ({
    synchronizeDatabase: jest.fn(),
}))
jest.mock('../../../src/database', () => ({
    database: { write: jest.fn() },
}))
jest.mock('../../../src/services/endpoints/profile', () => ({
    profileEndpoints: { checkHandle: jest.fn(), updateHandle: jest.fn() },
}))

const observableUser = (fields: Partial<User>) =>
    ({
        ...fields,
        observe: () => ({ subscribe: () => ({ unsubscribe: jest.fn() }) }),
    } as unknown as User)

describe('ProfileScreen', () => {
    let renderer: ReactTestRenderer

    afterEach(() => {
        act(() => renderer?.unmount())
    })

    it('opens the friends list from the profile', () => {
        act(() => {
            renderer = create(
                <ProfileScreen
                    currentUser={observableUser({
                        name: 'User',
                        totalPoints: 27,
                    })}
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

    it('displays the real identity and reacts to user updates', () => {
        let notify: (user: User) => void = () => undefined
        const user = observableUser({
            name: 'Ana',
            handle: 'ana',
            totalPoints: 0,
        })
        user.observe = (() => ({
            subscribe: (callback: (value: User) => void) => {
                notify = callback
                return { unsubscribe: jest.fn() }
            },
        })) as unknown as User['observe']
        act(() => {
            renderer = create(
                <ProfileScreen
                    currentUser={user}
                    onMenuPress={jest.fn()}
                    totalAccessDays={1}
                />,
            )
        })
        expect(renderer.root.findByProps({ children: '@ana' })).toBeTruthy()
        act(() => notify(observableUser({ name: 'Ana', handle: 'novo' })))
        expect(renderer.root.findByProps({ children: '@novo' })).toBeTruthy()
        act(() =>
            renderer.root
                .findByProps({ accessibilityLabel: 'Edit profile' })
                .props.onPress(),
        )
        expect(
            renderer.root.findByProps({ title: 'Edit profile' }),
        ).toBeTruthy()
    })

    it('shows the mascot name and falls back to the user name', () => {
        const user = observableUser({
            name: 'User',
            mascotName: 'Luna',
            totalPoints: 27,
        })
        const renderProfile = () => (
            <ProfileScreen
                currentUser={user}
                onMenuPress={jest.fn()}
                totalAccessDays={7}
            />
        )
        act(() => {
            renderer = create(renderProfile())
        })
        expect(renderer.root.findByType(MascotNameBadge).props.name).toBe(
            'Luna',
        )
        const badgeStyle = StyleSheet.flatten(
            renderer.root.findByProps({
                testID: 'profile-mascot-badge-container',
            }).props.style,
        )
        const editStyle = StyleSheet.flatten(
            renderer.root.findByProps({ testID: 'profile-edit-icon' }).props
                .style,
        )
        expect(badgeStyle.width).toBeGreaterThan(0)
        expect(badgeStyle.right).toBe(-badgeStyle.width)
        expect(editStyle.width).toBeGreaterThan(0)
        expect(editStyle.right).toBeLessThan(0)

        user.mascotName = undefined
        act(() => renderer.update(renderProfile()))
        expect(renderer.root.findByType(MascotNameBadge).props.name).toBe(
            'User',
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
