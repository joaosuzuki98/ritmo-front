import {
    Alert,
    Animated,
    Image,
    KeyboardAvoidingView,
    PanResponder,
    Platform,
    ScrollView,
    StyleSheet,
} from 'react-native'
import type {
    GestureResponderEvent,
    PanResponderGestureState,
} from 'react-native'
import { act, create } from 'react-test-renderer'
import type { ReactTestRenderer } from 'react-test-renderer'

import type { User } from '../../../src/database'
import { useLanguageStore } from '../../../src/localization/useLanguageStore'
import { ShopScreen } from '../../../src/screens/Shop/ShopScreen'

const mockMutateAsync = jest.fn()

jest.mock('../../../src/components/TopBar', () => ({
    TopBar: () => null,
}))
jest.mock('../../../src/components/StarBackground', () => ({
    StarBackground: () => null,
}))
jest.mock('../../../src/queries/useShopMutation', () => ({
    useShopMutation: () => ({ isPending: false, mutateAsync: mockMutateAsync }),
}))

describe('ShopScreen', () => {
    let renderer: ReactTestRenderer
    const onBack = jest.fn()

    beforeEach(() => {
        mockMutateAsync.mockReset().mockResolvedValue(undefined)
        useLanguageStore.setState({ language: 'en' })
        act(() => {
            renderer = create(
                <ShopScreen
                    currentUser={{ name: 'Ana', totalPoints: 27 } as User}
                    totalAccessDays={7}
                    onBack={onBack}
                    onMenuPress={jest.fn()}
                    onProfilePress={jest.fn()}
                />,
            )
        })
    })

    it('submits the selected mascot to the shop operation', async () => {
        jest.spyOn(Alert, 'alert')
        await act(async () => {
            renderer.root
                .findByProps({ accessibilityLabel: 'Buy now' })
                .props.onPress()
        })
        expect(mockMutateAsync).toHaveBeenCalledWith({
            type: 'purchase',
            value: 'venus',
        })
    })

    it('submits a normalized redeem code', async () => {
        jest.spyOn(Alert, 'alert')
        act(() => {
            renderer.root
                .findByProps({ accessibilityLabel: 'Redeem code' })
                .props.onChangeText(' abc123 ')
        })
        await act(async () => {
            renderer.root
                .findByProps({ accessibilityLabel: 'Redeem' })
                .props.onPress()
        })
        expect(mockMutateAsync).toHaveBeenCalledWith({
            type: 'redeem',
            value: 'ABC123',
        })
    })

    it('keeps the redeem input connected to keyboard-aware scrolling', () => {
        const scrollView = renderer.root.findByType(ScrollView)
        const input = renderer.root.findByProps({
            accessibilityLabel: 'Redeem code',
        })
        expect(
            renderer.root.findByType(KeyboardAvoidingView).props.behavior,
        ).toBe(Platform.OS === 'ios' ? 'padding' : 'height')
        expect(
            renderer.root.findByProps({ testID: 'shop-redeem-row' }).props
                .collapsable,
        ).toBe(false)
        expect(input.props.onFocus).toBe(scrollView.props.onFocus)
        expect(scrollView.props.onContentSizeChange).toBe(input.props.onFocus)
        expect(scrollView.props.onScroll).toEqual(expect.any(Function))
    })

    afterEach(() => {
        act(() => renderer.unmount())
        jest.restoreAllMocks()
    })

    it('selects mascots and updates the description', () => {
        let finishAnimation:
            | ((result: { finished: boolean }) => void)
            | undefined
        const start = jest.fn(
            (callback?: (result: { finished: boolean }) => void) => {
                finishAnimation = callback
            },
        )
        const timing = jest.spyOn(Animated, 'timing').mockReturnValue({
            start,
            stop: jest.fn(),
            reset: jest.fn(),
        } as unknown as ReturnType<typeof Animated.timing>)
        expect(
            renderer.root.findByProps({ accessibilityLabel: 'Select Venus' })
                .props.accessibilityState.selected,
        ).toBe(true)
        act(() =>
            renderer.root
                .findByProps({ accessibilityLabel: 'Select Mars' })
                .props.onPress(),
        )
        expect(timing).toHaveBeenCalledWith(
            expect.anything(),
            expect.objectContaining({ toValue: 0, useNativeDriver: true }),
        )
        expect(
            renderer.root.findByProps({
                children: 'A bold companion to keep you moving forward.',
            }),
        ).toBeTruthy()
        expect(
            renderer.root.findByProps({ accessibilityLabel: 'Select Venus' })
                .props.accessibilityState.selected,
        ).toBe(true)
        act(() =>
            renderer.root
                .findByProps({ accessibilityLabel: 'Select Sun' })
                .props.onPress(),
        )
        expect(timing).toHaveBeenCalledTimes(1)
        act(() => finishAnimation?.({ finished: true }))
        expect(
            renderer.root.findByProps({ accessibilityLabel: 'Select Mars' })
                .props.accessibilityState.selected,
        ).toBe(true)
        expect(
            renderer.root.findByProps({
                children: 'A bold companion to keep you moving forward.',
            }),
        ).toBeTruthy()
    })

    it('tracks dragging and settles without capturing vertical scrolling', () => {
        const createResponder = jest.spyOn(PanResponder, 'create')
        let finishAnimation:
            | ((result: { finished: boolean }) => void)
            | undefined
        const start = jest.fn(
            (callback?: (result: { finished: boolean }) => void) => {
                finishAnimation = callback
            },
        )
        const timing = jest.spyOn(Animated, 'timing').mockReturnValue({
            start,
            stop: jest.fn(),
            reset: jest.fn(),
        } as unknown as ReturnType<typeof Animated.timing>)
        act(() => {
            renderer.unmount()
            renderer = create(
                <ShopScreen
                    currentUser={{ name: 'Ana', totalPoints: 27 } as User}
                    totalAccessDays={7}
                    onBack={onBack}
                    onMenuPress={jest.fn()}
                    onProfilePress={jest.fn()}
                />,
            )
        })
        act(() =>
            renderer.root.findByType(ScrollView).props.onLayout({
                nativeEvent: { layout: { width: 400 } },
            }),
        )
        const config =
            createResponder.mock.calls[createResponder.mock.calls.length - 1][0]
        const event = {} as GestureResponderEvent
        const horizontal = { dx: -66, dy: 5, vx: 0 } as PanResponderGestureState
        const vertical = { dx: 5, dy: 60 } as PanResponderGestureState
        const setValue = jest.spyOn(Animated.Value.prototype, 'setValue')
        expect(config.onMoveShouldSetPanResponder?.(event, vertical)).toBe(
            false,
        )
        expect(config.onMoveShouldSetPanResponder?.(event, horizontal)).toBe(
            true,
        )
        act(() => {
            config.onPanResponderMove?.(event, horizontal)
            config.onPanResponderMove?.(event, {
                ...horizontal,
                dx: 66,
            })
            config.onPanResponderMove?.(event, {
                ...horizontal,
                dx: -500,
            })
        })
        expect(setValue).toHaveBeenCalledWith(1.5)
        expect(setValue).toHaveBeenCalledWith(0.5)
        expect(setValue).toHaveBeenCalledWith(2)
        expect(
            renderer.root.findByProps({
                children: 'A radiant companion to bring sunshine to your day.',
            }),
        ).toBeTruthy()
        act(() => {
            config.onPanResponderRelease?.(event, {
                ...horizontal,
                dx: -20,
            })
        })
        expect(timing).toHaveBeenLastCalledWith(
            expect.anything(),
            expect.objectContaining({ toValue: 1 }),
        )
        expect(
            renderer.root.findByProps({
                children: 'A graceful companion to brighten your journey.',
            }),
        ).toBeTruthy()
        act(() => finishAnimation?.({ finished: true }))
        act(() => {
            config.onPanResponderTerminate?.(event, horizontal)
        })
        expect(timing).toHaveBeenLastCalledWith(
            expect.anything(),
            expect.objectContaining({ toValue: 1 }),
        )
        act(() => finishAnimation?.({ finished: true }))
        act(() => {
            config.onPanResponderRelease?.(event, horizontal)
        })
        expect(timing).toHaveBeenLastCalledWith(
            expect.anything(),
            expect.objectContaining({ toValue: 2, useNativeDriver: true }),
        )
        expect(start).toHaveBeenCalledTimes(3)
    })

    it('returns to the previous screen', () => {
        act(() =>
            renderer.root
                .findByProps({ accessibilityLabel: 'Back to previous screen' })
                .props.onPress(),
        )
        expect(onBack).toHaveBeenCalled()
    })

    it('shows the synced balance instead of the mocked amount', () => {
        expect(
            renderer.root.findByProps({
                accessibilityLabel: 'Cosmic dust balance: 0',
            }),
        ).toBeTruthy()
        act(() => {
            renderer.update(
                <ShopScreen
                    currentUser={
                        {
                            name: 'Ana',
                            totalPoints: 27,
                            cosmicDust: 750,
                        } as User
                    }
                    totalAccessDays={7}
                    onBack={onBack}
                    onMenuPress={jest.fn()}
                    onProfilePress={jest.fn()}
                />,
            )
        })
        expect(
            renderer.root.findByProps({
                accessibilityLabel: 'Cosmic dust balance: 750',
            }),
        ).toBeTruthy()
    })

    it('marks purchased mascots as owned and disables repurchase', () => {
        act(() => {
            renderer.update(
                <ShopScreen
                    currentUser={
                        {
                            name: 'Ana',
                            totalPoints: 27,
                            ownedMascotsSnapshot: '["venus"]',
                        } as User
                    }
                    totalAccessDays={7}
                    onBack={onBack}
                    onMenuPress={jest.fn()}
                    onProfilePress={jest.fn()}
                />,
            )
        })
        expect(
            renderer.root.findByProps({ accessibilityLabel: 'Owned' }).props
                .disabled,
        ).toBe(true)
    })

    it('sizes both banners to the available width and updates on resize', () => {
        const scrollView = renderer.root.findByType(ScrollView)
        act(() =>
            scrollView.props.onLayout({
                nativeEvent: { layout: { width: 400 } },
            }),
        )
        const images = renderer.root.findAllByType(Image)
        expect(StyleSheet.flatten(images[0].props.style)).toMatchObject({
            width: 352,
            height: 352 * (960 / 1600),
        })
        expect(StyleSheet.flatten(images[1].props.style)).toMatchObject({
            width: 352 * (1680 / 1600),
            height: 352 * (1392 / 1600),
            marginLeft: -352 * (80 / 1600),
        })
        expect(
            StyleSheet.flatten(
                renderer.root.findByProps({
                    accessibilityLabel: 'Ritmo Plus plan',
                }).props.style,
            ),
        ).toMatchObject({ width: 352, overflow: 'hidden' })
        act(() =>
            scrollView.props.onLayout({
                nativeEvent: { layout: { width: 320 } },
            }),
        )
        expect(StyleSheet.flatten(images[0].props.style).width).toBe(272)
        expect(StyleSheet.flatten(images[1].props.style).width).toBe(
            272 * (1680 / 1600),
        )
    })

    it('shows a preview message rather than making a purchase', () => {
        const alert = jest.spyOn(Alert, 'alert')
        act(() =>
            renderer.root
                .findByProps({ accessibilityLabel: 'Cosmic dust bundle' })
                .props.onPress(),
        )
        expect(alert).toHaveBeenCalledWith(
            'Shop preview',
            'Purchases and code redemption are not available yet.',
        )
    })
})
