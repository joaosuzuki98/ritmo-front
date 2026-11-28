import { act, create } from 'react-test-renderer'
import { Text } from 'react-native'
import type { ReactTestRenderer } from 'react-test-renderer'

import { FormActionButton } from '../../../src/components/FormActionButton'
import type { User } from '../../../src/database'
import { useFriendsQuery } from '../../../src/queries/useFriendsQuery'
import { UserProfileScreen } from '../../../src/screens/UserProfile/UserProfileScreen'

jest.mock('../../../src/queries/useFriendsQuery', () => ({
    useFriendsQuery: jest.fn(),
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
