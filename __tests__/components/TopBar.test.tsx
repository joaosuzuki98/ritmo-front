import { AccessibilityInfo, Animated, Text } from 'react-native'
import { act, create } from 'react-test-renderer'
import type { ReactTestRenderer } from 'react-test-renderer'

import { TopBar } from '../../src/components/TopBar'

describe('TopBar experience animation', () => {
    let renderer: ReactTestRenderer
    const start = jest.fn()
    const stop = jest.fn()
    const remove = jest.fn()
    const props = {
        userName: 'Ana',
        totalAccessDays: 7,
        onMenuPress: jest.fn(),
        onProfilePress: jest.fn(),
    }

    const renderBar = (totalPoints: number) => (
        <TopBar {...props} totalPoints={totalPoints} />
    )

    beforeEach(() => {
        jest.spyOn(
            AccessibilityInfo,
            'isReduceMotionEnabled',
        ).mockResolvedValue(false)
        jest.spyOn(AccessibilityInfo, 'addEventListener').mockReturnValue({
            remove,
        })
        jest.spyOn(Animated, 'timing').mockReturnValue({
            start,
            stop,
            reset: jest.fn(),
        })
    })

    afterEach(() => {
        act(() => renderer?.unmount())
        jest.restoreAllMocks()
        jest.clearAllMocks()
    })

    it('animates only gains and displays the amount gained', async () => {
        await act(async () => {
            renderer = create(renderBar(20))
        })
        expect(start).not.toHaveBeenCalled()

        act(() => renderer.update(renderBar(30)))
        expect(start).toHaveBeenCalledTimes(1)
        expect(
            renderer.root
                .findAllByType(Text)
                .some(
                    text =>
                        JSON.stringify(text.props.children) ===
                        '["+",10," XP"]',
                ),
        ).toBe(true)

        act(() => renderer.update(renderBar(20)))
        expect(start).toHaveBeenCalledTimes(1)
        expect(stop).toHaveBeenCalled()
    })

    it('does not animate when reduced motion is enabled', async () => {
        jest.mocked(AccessibilityInfo.isReduceMotionEnabled).mockResolvedValue(
            true,
        )
        await act(async () => {
            renderer = create(renderBar(20))
        })
        act(() => renderer.update(renderBar(30)))
        expect(start).not.toHaveBeenCalled()
    })
})
