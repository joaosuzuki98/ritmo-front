import { act, create } from 'react-test-renderer'
import { Text } from 'react-native'
import type { ReactTestRenderer } from 'react-test-renderer'

import { FormActionButton } from '../../../src/components/FormActionButton'
import type { User } from '../../../src/database'
import { useFriendsQuery } from '../../../src/queries/useFriendsQuery'
import { UserProfileScreen } from '../../../src/screens/UserProfile/UserProfileScreen'
import { FriendsModal } from '../../../src/screens/Profile/components/FriendsModal'

jest.mock('../../../src/queries/useFriendsQuery', () => ({
    useFriendsQuery: jest.fn(),
}))
jest.mock('../../../src/queries/usePublicProfileFriendsQuery', () => ({
    usePublicProfileFriendsQuery: () => ({
        data: [
            { id: 'third', name: 'Jo', handle: 'jo123', mascotType: 'moon' },
        ],
        isSuccess: true,
        isLoading: false,
        isError: false,
    }),
}))
jest.mock('../../../src/screens/Profile/components/FriendsModal', () => ({
    FriendsModal: () => null,
}))
jest.mock('../../../src/queries/usePublicProfileQuery', () => ({
    usePublicProfileQuery: () => ({
        data: {
            mascotName: 'Luna',
            mascotType: 'moon',
            habitCount: 10,
            todoCount: 0,
            eventCount: 2,
            taskCount: 3,
            friendCount: 4,
            completionDays: 5,
            dayStreak: 5,
            completedHabits: 6,
            totalPoints: 500,
        },
        isError: false,
    }),
}))
jest.mock('../../../src/localization/useTranslation', () => ({
    useTranslation: () => ({ t: (text: string) => text }),
}))
jest.mock('../../../src/components/TopBar', () => ({
    TopBar: () => null,
}))
jest.mock('../../../src/components/StarBackground', () => ({
    StarBackground: () => null,
}))
jest.mock('phosphor-react-native', () => {
    const { View } = require('react-native')
    return { Fire: View, Lightning: View, Stack: View, Trophy: View }
})

describe('UserProfileScreen', () => {
    let renderer: ReactTestRenderer
    const friend = {
        id: 'friend',
        name: 'Ana',
        handle: 'ana',
        mascotType: 'moon',
    }
    const send = { mutate: jest.fn(), isPending: false, isError: false }
    const onOpenUserProfile = jest.fn()

    afterEach(() => {
        act(() => renderer?.unmount())
        jest.clearAllMocks()
    })

    const renderProfile = (friends: (typeof friend)[]) => {
        jest.mocked(useFriendsQuery).mockReturnValue({
            friends: { data: friends, isError: false },
            send,
        } as unknown as ReturnType<typeof useFriendsQuery>)
        act(() => {
            renderer = create(
                <UserProfileScreen
                    currentUser={
                        { id: 'me', name: 'Me', totalPoints: 0 } as User
                    }
                    user={friend}
                    totalAccessDays={1}
                    onMenuPress={jest.fn()}
                    onBack={jest.fn()}
                    onOpenUserProfile={onOpenUserProfile}
                />,
            )
        })
    }

    it('does not offer an invitation to an existing friend', () => {
        renderProfile([friend])
        expect(renderer.root.findAllByType(FormActionButton)).toHaveLength(0)
        const values = renderer.root
            .findAllByType(Text)
            .map(text => text.props.children)
        expect(values).toEqual(expect.arrayContaining([10, 0, 500]))
    })

    it('keeps the league value on one line and adjusts its font size', () => {
        renderProfile([friend])
        const league = renderer.root
            .findAllByType(Text)
            .find(text => text.props.children === 'Troposphere')
        expect(league?.props.numberOfLines).toBe(1)
        expect(league?.props.adjustsFontSizeToFit).toBe(true)
    })

    it('shows the visited user friends and opens the complete list', () => {
        renderProfile([friend])
        const values = renderer.root
            .findAllByType(Text)
            .map(text => text.props.children)
        expect(values).toContain('Jo')
        expect(
            renderer.root.findByType(FriendsModal).props.friends,
        ).toHaveLength(1)
        act(() =>
            renderer.root
                .findByProps({ accessibilityLabel: 'Friends: View all' })
                .props.onPress(),
        )
        expect(renderer.root.findByType(FriendsModal).props.isVisible).toBe(
            true,
        )
        act(() =>
            renderer.root.findByType(FriendsModal).props.onSelectFriend({
                id: 'third',
                name: 'Jo',
                handle: 'jo123',
                mascotType: 'moon',
            }),
        )
        expect(onOpenUserProfile).toHaveBeenCalledWith(
            expect.objectContaining({ id: 'third' }),
        )
        expect(renderer.root.findByType(FriendsModal).props.isVisible).toBe(
            false,
        )
    })

    it('sends an invitation from a friend row without opening their profile', () => {
        renderProfile([friend])
        act(() =>
            renderer.root
                .findByProps({ accessibilityLabel: 'Add a friend: @jo123' })
                .props.onPress(),
        )
        expect(send.mutate).toHaveBeenCalledWith('jo123', expect.any(Object))
        expect(onOpenUserProfile).not.toHaveBeenCalled()
        act(() => send.mutate.mock.calls[0][1].onSuccess())
        expect(
            renderer.root.findByProps({
                accessibilityLabel: 'Add a friend: @jo123',
            }).props.disabled,
        ).toBe(true)
    })

    it('does not offer an invitation when the listed user is already a friend', () => {
        renderProfile([
            friend,
            { id: 'third', name: 'Jo', handle: 'jo123', mascotType: 'moon' },
        ])
        expect(
            renderer.root.findAllByProps({
                accessibilityLabel: 'Add a friend: @jo123',
            }),
        ).toHaveLength(0)
    })

    it('sends an invitation to a non-friend and prevents duplicate submissions', () => {
        renderProfile([])
        act(() => renderer.root.findByType(FormActionButton).props.onPress())
        expect(send.mutate).toHaveBeenCalledWith('ana', expect.any(Object))
        act(() => send.mutate.mock.calls[0][1].onSuccess())
        expect(renderer.root.findByType(FormActionButton).props.disabled).toBe(
            true,
        )
    })
})
