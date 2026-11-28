import { Text } from 'react-native'
import { act, create } from 'react-test-renderer'
import type { ReactTestRenderer } from 'react-test-renderer'

import { TopBar } from '../../../src/components/TopBar'
import type { User } from '../../../src/database'
import { useLanguageStore } from '../../../src/localization/useLanguageStore'
import { useLeaderboardQuery } from '../../../src/queries/useLeaderboardQuery'
import { LeaderboardScreen } from '../../../src/screens/Leaderboard/LeaderboardScreen'

jest.mock('../../../src/components/TopBar', () => ({ TopBar: () => null }))
jest.mock('../../../src/components/StarBackground', () => ({
    StarBackground: () => null,
}))
jest.mock('../../../src/queries/useLeaderboardQuery', () => ({
    useLeaderboardQuery: jest.fn(),
}))

describe('LeaderboardScreen', () => {
    let renderer: ReactTestRenderer
    const onBack = jest.fn()
    const onMenuPress = jest.fn()
    const onProfilePress = jest.fn()
    const refetch = jest.fn()
    const currentUser = {
        id: 'me',
        name: 'Ana',
        handle: 'ana',
        mascotType: null,
        totalPoints: 27,
        position: 25,
    }

    const renderScreen = () => {
        act(() => {
            renderer = create(
                <LeaderboardScreen
                    currentUser={currentUser as unknown as User}
                    totalAccessDays={7}
                    onBack={onBack}
                    onMenuPress={onMenuPress}
                    onProfilePress={onProfilePress}
                />,
            )
        })
    }

    afterEach(() => {
        act(() => renderer?.unmount())
        useLanguageStore.setState({ language: 'en' })
        jest.clearAllMocks()
    })

    it('shows real ranking entries and the current user outside the page', () => {
        jest.mocked(useLeaderboardQuery).mockReturnValue({
            isPending: false,
            isError: false,
            refetch,
            data: {
                data: [
                    {
                        ...currentUser,
                        id: 'other',
                        name: 'Bia',
                        position: 1,
                        totalPoints: 100,
                    },
                ],
                currentUser,
                page: 1,
                pageSize: 20,
                totalItems: 25,
                totalPages: 2,
            },
        } as never)
        renderScreen()
        const values = renderer.root
            .findAllByType(Text)
            .map(text => text.props.children)
        expect(values).toEqual(
            expect.arrayContaining([
                'You are in the',
                'Troposphere',
                'Top 30 advance to the next stage',
                'Bia',
                'Ana',
                1,
                25,
                100,
                27,
                'Your position',
            ]),
        )
        expect(renderer.root.findByType(TopBar).props).toEqual(
            expect.objectContaining({ userName: 'Ana', totalPoints: 27 }),
        )
        act(() =>
            renderer.root
                .findByProps({ accessibilityLabel: 'Back to previous screen' })
                .props.onPress(),
        )
        expect(onBack).toHaveBeenCalledTimes(1)
    })

    it('shows an error and allows retrying', () => {
        jest.mocked(useLeaderboardQuery).mockReturnValue({
            isPending: false,
            isError: true,
            isFetching: false,
            data: {
                data: [{ ...currentUser, name: 'Cached user' }],
                currentUser,
                totalPages: 1,
            },
            refetch,
        } as never)
        renderScreen()
        const values = renderer.root
            .findAllByType(Text)
            .map(text => text.props.children)
        expect(values).toContain(
            'Could not load leaderboard. Connect and try again.',
        )
        expect(values).not.toContain('Cached user')
        const retry = renderer.root
            .findAllByProps({ accessibilityRole: 'button' })
            .find(button =>
                button
                    .findAllByType(Text)
                    .some(text => text.props.children === 'Try again'),
            )
        act(() => retry?.props.onPress())
        expect(refetch).toHaveBeenCalledTimes(1)
    })

    it('shows a progress indicator instead of cached entries while synchronizing', () => {
        jest.mocked(useLeaderboardQuery).mockReturnValue({
            isPending: false,
            isFetching: true,
            isError: false,
            refetch,
            data: {
                data: [{ ...currentUser, name: 'Cached user' }],
                currentUser,
                totalPages: 1,
            },
        } as never)
        renderScreen()
        const values = renderer.root
            .findAllByType(Text)
            .map(text => text.props.children)
        expect(values).toContain('Syncing leaderboard')
        expect(values).not.toContain('Cached user')
        expect(
            renderer.root.findByProps({ accessibilityRole: 'progressbar' }),
        ).toBeDefined()
    })
})
