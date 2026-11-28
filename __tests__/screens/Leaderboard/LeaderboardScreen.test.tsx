import { Text } from 'react-native'
import { act, create } from 'react-test-renderer'
import type { ReactTestRenderer } from 'react-test-renderer'

import { TopBar } from '../../../src/components/TopBar'
import type { User } from '../../../src/database'
import { useLanguageStore } from '../../../src/localization/useLanguageStore'
import { LeaderboardScreen } from '../../../src/screens/Leaderboard/LeaderboardScreen'

jest.mock('../../../src/components/TopBar', () => ({
    TopBar: () => null,
}))
jest.mock('../../../src/components/StarBackground', () => ({
    StarBackground: () => null,
}))

describe('LeaderboardScreen', () => {
    let renderer: ReactTestRenderer
    const onBack = jest.fn()
    const onMenuPress = jest.fn()
    const onProfilePress = jest.fn()

    const renderScreen = () => {
        act(() => {
            renderer = create(
                <LeaderboardScreen
                    currentUser={{ name: 'Ana', totalPoints: 27 } as User}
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

    it('shows the league, mock rankings, and current user details', () => {
        useLanguageStore.setState({ language: 'en' })
        renderScreen()
        const values = renderer.root
            .findAllByType(Text)
            .map(text => text.props.children)
        expect(values).toEqual(
            expect.arrayContaining([
                'Troposphere',
                'Top 30 advance to the next stage',
                'Ana',
                'Outro teste',
                'Fulano',
                'Siclano',
                'Beltrano',
                100,
                99,
                98,
                97,
                50,
            ]),
        )
        expect(renderer.root.findByType(TopBar).props).toEqual(
            expect.objectContaining({
                userName: 'Ana',
                totalPoints: 27,
                totalAccessDays: 7,
                onMenuPress,
                onProfilePress,
            }),
        )
        act(() =>
            renderer.root
                .findByProps({ accessibilityLabel: 'Back to previous screen' })
                .props.onPress(),
        )
        expect(onBack).toHaveBeenCalledTimes(1)
    })

    it('translates the league text', () => {
        useLanguageStore.setState({ language: 'pt' })
        renderScreen()
        const values = renderer.root
            .findAllByType(Text)
            .map(text => text.props.children)
        expect(values).toEqual(
            expect.arrayContaining([
                'Você está na',
                'Troposfera',
                'Os 30 primeiros avançam para a próxima etapa',
            ]),
        )
    })
})
