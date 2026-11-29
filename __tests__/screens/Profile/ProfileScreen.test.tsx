import { FlatList, StyleSheet, Text, TextInput } from 'react-native'
import { act, create } from 'react-test-renderer'
import type { ReactTestRenderer } from 'react-test-renderer'

import type { User } from '../../../src/database'
import { BottomSheetLayout } from '../../../src/components/BottomSheetLayout'
import { MascotNameBadge } from '../../../src/components/MascotNameBadge'
import { FriendsModal } from '../../../src/screens/Profile/components/FriendsModal'
import { FriendRow } from '../../../src/screens/Profile/components/FriendRow'
import { colors } from '../../../src/styles/colors'
import { ProfileScreen } from '../../../src/screens/Profile/ProfileScreen'
import { EditMascotModal } from '../../../src/screens/Profile/components/EditMascotModal'
import { FormTextInput } from '../../../src/components/FormTextInput'
import { FormActionButton as MascotSaveButton } from '../../../src/components/FormActionButton'

jest.mock('phosphor-react-native', () => {
    const { View } = require('react-native')
    return {
        ArrowsClockwise: View,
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
const mockDecide = jest.fn()
jest.mock('../../../src/queries/useFriendsQuery', () => ({
    useFriendsQuery: () => ({
        friends: {
            data: [
                {
                    id: '1',
                    name: 'Stella',
                    handle: 'stella',
                    mascotType: 'mars',
                },
            ],
            isSuccess: true,
        },
        invitations: {
            data: [
                {
                    id: 'invitation-1',
                    sender: {
                        id: '2',
                        name: 'Luna',
                        handle: 'luna',
                        mascotType: null,
                    },
                },
            ],
            isSuccess: true,
        },
        send: { mutateAsync: jest.fn() },
        decide: { mutate: mockDecide, isPending: false },
    }),
}))
jest.mock('../../../src/screens/Profile/useProfileStatsViewModel', () => ({
    useProfileStatsViewModel: () => ({
        habitCount: 3,
        todoCount: 4,
        eventCount: 5,
        taskCount: 6,
        completedHabits: 8,
        dayStreak: 7,
    }),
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

    it('lets the user equip only owned mascots', async () => {
        const user = observableUser({
            name: 'User',
            totalPoints: 27,
            mascotType: 'moon',
            ownedMascotsSnapshot: '["mars"]',
        })
        Object.assign(user, {
            database: { write: async (fn: () => Promise<void>) => fn() },
            update: async (change: (record: User) => void) => {
                change(user)
                return user
            },
        })
        act(() => {
            renderer = create(
                <ProfileScreen
                    currentUser={user}
                    onMenuPress={jest.fn()}
                    onOpenUserProfile={jest.fn()}
                    totalAccessDays={7}
                />,
            )
        })
        expect(renderer.root.findAllByType(EditMascotModal)).toHaveLength(0)
        act(() => {
            renderer.root
                .findByProps({ accessibilityLabel: 'Edit mascot' })
                .props.onPress()
        })
        expect(
            renderer.root.findAllByProps({
                accessibilityLabel: 'Equip mascot: venus',
            }),
        ).toHaveLength(0)
        act(() => {
            renderer.root
                .findByProps({ accessibilityLabel: 'Equip mascot: mars' })
                .props.onPress()
        })
        expect(user.mascotType).toBe('moon')
        act(() => {
            renderer.root
                .findByType(EditMascotModal)
                .findByType(FormTextInput)
                .props.onChangeText('  Astro  ')
        })
        await act(async () => {
            await renderer.root
                .findByType(EditMascotModal)
                .findByType(MascotSaveButton)
                .props.onPress()
        })
        expect(user.mascotType).toBe('mars')
        expect(user.mascotName).toBe('Astro')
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
                    onOpenUserProfile={jest.fn()}
                    totalAccessDays={7}
                />,
            )
        })
        const invitation = renderer.root
            .findAllByType(FriendRow)
            .find(row => row.props.friend.handle === 'luna')
        const texts = invitation?.findAllByType(Text)
        expect(texts?.map(text => text.props.children)).toEqual([
            'Luna',
            ['@', 'luna'],
        ])
        expect(StyleSheet.flatten(texts?.[0].props.style).color).toBe(
            colors.white,
        )
        expect(StyleSheet.flatten(texts?.[1].props.style).color).toBe(
            colors.textMuted,
        )
        const friend = renderer.root
            .findAllByType(FriendRow)
            .find(row => row.props.friend.handle === 'stella')
        const friendTexts = friend?.findAllByType(Text)
        expect(friendTexts?.map(text => text.props.children)).toEqual([
            'Stella',
            ['@', 'stella'],
        ])
        expect(StyleSheet.flatten(friendTexts?.[0].props.style).color).toBe(
            colors.white,
        )
        expect(StyleSheet.flatten(friendTexts?.[1].props.style).color).toBe(
            colors.textMuted,
        )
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

    it('opens the add friend form and allows answering invitations', () => {
        act(() => {
            renderer = create(
                <ProfileScreen
                    currentUser={observableUser({
                        id: 'me',
                        name: 'User',
                        totalPoints: 0,
                    })}
                    onMenuPress={jest.fn()}
                    onOpenUserProfile={jest.fn()}
                    totalAccessDays={1}
                />,
            )
        })
        act(() =>
            renderer.root
                .findByProps({
                    accessibilityLabel: 'Accept invitation from @luna',
                })
                .props.onPress(),
        )
        expect(mockDecide).toHaveBeenCalledWith({
            id: 'invitation-1',
            decision: 'accept',
        })
        act(() =>
            renderer.root
                .findByProps({
                    accessibilityLabel: 'Decline invitation from @luna',
                })
                .props.onPress(),
        )
        expect(mockDecide).toHaveBeenCalledWith({
            id: 'invitation-1',
            decision: 'reject',
        })
        const {
            FormActionButton,
        } = require('../../../src/components/FormActionButton')
        act(() =>
            renderer.root
                .findAllByType(FormActionButton)
                .find(button => button.props.title === 'Add a friend')
                ?.props.onPress(),
        )
        expect(
            renderer.root.findByProps({
                title: 'Add a friend',
                closeAccessibilityLabel: 'Close add friend',
            }),
        ).toBeTruthy()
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
                    onOpenUserProfile={jest.fn()}
                    totalAccessDays={1}
                />,
            )
        })
        expect(renderer.root.findByProps({ children: '@ana' })).toBeTruthy()
        expect(renderer.root.findByProps({ children: 3 })).toBeTruthy()
        expect(renderer.root.findByProps({ children: 7 })).toBeTruthy()
        expect(
            renderer.root.findByProps({ children: 'Troposphere' }),
        ).toBeTruthy()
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
                onOpenUserProfile={jest.fn()}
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
            renderer = create(
                <FriendsModal
                    onSelectFriend={jest.fn()}
                    isVisible
                    onClose={onClose}
                    friends={[
                        {
                            id: '1',
                            name: 'Stella',
                            handle: 'stella',
                            mascotType: 'mars',
                        },
                        {
                            id: '2',
                            name: 'Luna',
                            handle: 'luna',
                            mascotType: null,
                        },
                    ]}
                />,
            )
        })
        expect(renderer.root.findByType(FlatList).props.data).toHaveLength(2)

        act(() => {
            renderer.root.findByType(TextInput).props.onChangeText(' @STEL ')
        })
        expect(renderer.root.findByType(FlatList).props.data).toEqual([
            expect.objectContaining({ handle: 'stella' }),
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
