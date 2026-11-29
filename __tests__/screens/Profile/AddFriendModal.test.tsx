import { act, create } from 'react-test-renderer'
import type { ReactTestRenderer } from 'react-test-renderer'
import { FormActionButton } from '../../../src/components/FormActionButton'
import { FormTextInput } from '../../../src/components/FormTextInput'
import { AddFriendModal } from '../../../src/screens/Profile/components/AddFriendModal'

jest.mock('../../../src/components/BottomSheetLayout', () => ({
    BottomSheetLayout: ({ children }: { children: React.ReactNode }) =>
        children,
}))
jest.mock('../../../src/localization/useTranslation', () => ({
    useTranslation: () => ({ t: (text: string) => text }),
}))
jest.mock('../../../src/hooks/useFocusedInputScroll', () => ({
    useFocusedInputScroll: () => ({
        scrollRef: { current: null },
        ensureFocusedInputVisible: jest.fn(),
        handleScroll: jest.fn(),
    }),
}))

describe('add friend', () => {
    let renderer: ReactTestRenderer
    afterEach(() => act(() => renderer?.unmount()))

    it('normalizes an identifier and shows success', async () => {
        const onSend = jest.fn().mockResolvedValue(undefined)
        await act(async () => {
            renderer = create(
                <AddFriendModal onClose={jest.fn()} onSend={onSend} />,
            )
        })
        act(() => {
            renderer.root
                .findByType(FormTextInput)
                .props.onChangeText(' @ANA.Silva ')
        })
        await act(async () => {
            await renderer.root.findByType(FormActionButton).props.onPress()
        })
        expect(onSend).toHaveBeenCalledWith('ana.silva')
        expect(
            renderer.root.findByProps({ children: 'Invitation sent.' }),
        ).toBeTruthy()
    })

    it('reports a duplicate invitation', async () => {
        const onSend = jest.fn().mockRejectedValue({
            isAxiosError: true,
            response: { status: 409 },
        })
        await act(async () => {
            renderer = create(
                <AddFriendModal onClose={jest.fn()} onSend={onSend} />,
            )
        })
        act(() => {
            renderer.root.findByType(FormTextInput).props.onChangeText('@ana')
        })
        await act(async () => {
            await renderer.root.findByType(FormActionButton).props.onPress()
        })
        expect(
            renderer.root.findByProps({
                children: 'A friendship or invitation already exists.',
            }),
        ).toBeTruthy()
    })

    it('rejects an invalid identifier before sending', async () => {
        const onSend = jest.fn()
        await act(async () => {
            renderer = create(
                <AddFriendModal onClose={jest.fn()} onSend={onSend} />,
            )
        })
        act(() => {
            renderer.root.findByType(FormTextInput).props.onChangeText('@a')
        })
        await act(async () => {
            await renderer.root.findByType(FormActionButton).props.onPress()
        })
        expect(onSend).not.toHaveBeenCalled()
        expect(
            renderer.root.findByProps({
                children: 'Enter a valid identifier.',
            }),
        ).toBeTruthy()
    })
})
