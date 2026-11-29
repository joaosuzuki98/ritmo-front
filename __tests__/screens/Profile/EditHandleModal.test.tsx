import { act, create } from 'react-test-renderer'
import type { ReactTestRenderer } from 'react-test-renderer'
import { ScrollView } from 'react-native'

import { FormActionButton } from '../../../src/components/FormActionButton'
import { FormTextInput } from '../../../src/components/FormTextInput'
import { BottomSheetLayout } from '../../../src/components/BottomSheetLayout'
import type { User } from '../../../src/database'
import { synchronizeDatabase } from '../../../src/database/sync/synchronize'
import { profileEndpoints } from '../../../src/services/endpoints/profile'
import { EditHandleModal } from '../../../src/screens/Profile/components/EditHandleModal'
import { useFocusedInputScroll } from '../../../src/hooks/useFocusedInputScroll'

jest.mock('../../../src/components/BottomSheetLayout', () => ({
    BottomSheetLayout: ({ children }: { children: React.ReactNode }) =>
        children,
}))
jest.mock('../../../src/localization/useTranslation', () => ({
    useTranslation: () => ({ t: (text: string) => text }),
}))
jest.mock('../../../src/database', () => ({
    database: { write: (callback: () => Promise<void>) => callback() },
}))
jest.mock('../../../src/database/sync/synchronize', () => ({
    synchronizeDatabase: jest.fn(),
}))
jest.mock('../../../src/services/endpoints/profile', () => ({
    profileEndpoints: { checkHandle: jest.fn(), updateHandle: jest.fn() },
}))
jest.mock('../../../src/hooks/useFocusedInputScroll', () => {
    const scroll = {
        scrollRef: { current: null },
        ensureFocusedInputVisible: jest.fn(),
        handleScroll: jest.fn(),
    }
    return { useFocusedInputScroll: () => scroll }
})

const makeUser = () => {
    const user = {
        name: 'Ana',
        handle: 'old',
        update: jest.fn(),
    } as unknown as User
    jest.mocked(user.update).mockImplementation(async callback => {
        callback?.(user)
        return user
    })
    return user
}

describe('edit profile', () => {
    let renderer: ReactTestRenderer
    beforeEach(() => jest.resetAllMocks())
    afterEach(() => act(() => renderer?.unmount()))

    const save = async () => {
        await act(async () => {
            await renderer.root.findByType(FormActionButton).props.onPress()
        })
    }

    it('uses the existing focused-input scroll handling in the keyboard-aware sheet', async () => {
        await act(async () => {
            renderer = create(
                <EditHandleModal
                    currentUser={makeUser()}
                    onClose={jest.fn()}
                />,
            )
        })
        const scroll = renderer.root.findByType(ScrollView)
        expect(
            renderer.root.findByType(BottomSheetLayout).props
                .avoidKeyboardOnAndroid,
        ).toBe(true)
        const { ensureFocusedInputVisible, handleScroll } =
            useFocusedInputScroll()
        expect(scroll.props.keyboardShouldPersistTaps).toBe('handled')
        expect(scroll.props.onFocus).toBe(ensureFocusedInputVisible)
        expect(scroll.props.onLayout).toBe(ensureFocusedInputVisible)
        expect(scroll.props.onContentSizeChange).toBe(ensureFocusedInputVisible)
        expect(scroll.props.onScroll).toBe(handleScroll)
    })

    it('saves the name and confirmed identifier, without an availability button', async () => {
        const user = makeUser()
        const onClose = jest.fn()
        jest.mocked(profileEndpoints.updateHandle).mockResolvedValue({
            handle: 'novo.nome',
        })
        jest.mocked(synchronizeDatabase).mockResolvedValue()
        await act(async () => {
            renderer = create(
                <EditHandleModal currentUser={user} onClose={onClose} />,
            )
        })
        act(() => {
            renderer.root
                .findAllByType(FormTextInput)[0]
                .props.onChangeText(' Maria ')
            renderer.root
                .findAllByType(FormTextInput)[1]
                .props.onChangeText(' Novo.Nome ')
        })
        expect(renderer.root.findAllByType(FormActionButton)).toHaveLength(1)
        await save()
        expect(profileEndpoints.updateHandle).toHaveBeenCalledWith('novo.nome')
        expect(profileEndpoints.checkHandle).not.toHaveBeenCalled()
        expect(user.name).toBe('Maria')
        expect(synchronizeDatabase).toHaveBeenCalledTimes(1)
        expect(onClose).toHaveBeenCalledTimes(1)
    })

    it('saves a name offline without requiring a handle request', async () => {
        const user = makeUser()
        jest.mocked(synchronizeDatabase).mockRejectedValue(new Error('offline'))
        await act(async () => {
            renderer = create(
                <EditHandleModal currentUser={user} onClose={jest.fn()} />,
            )
        })
        act(() => {
            renderer.root
                .findAllByType(FormTextInput)[0]
                .props.onChangeText('Maria')
        })
        await save()
        expect(user.name).toBe('Maria')
        expect(profileEndpoints.updateHandle).not.toHaveBeenCalled()
        expect(
            renderer.root.findByProps({
                children:
                    'Profile saved, but sync failed. Retry or close and sync later.',
            }),
        ).toBeTruthy()
    })

    it('does not repeat a confirmed update when sync needs retry', async () => {
        const user = makeUser()
        jest.mocked(profileEndpoints.updateHandle).mockResolvedValue({
            handle: 'novo',
        })
        jest.mocked(synchronizeDatabase)
            .mockRejectedValueOnce(new Error('offline'))
            .mockResolvedValueOnce()
        const onClose = jest.fn()
        await act(async () => {
            renderer = create(
                <EditHandleModal currentUser={user} onClose={onClose} />,
            )
        })
        act(() => {
            renderer.root
                .findAllByType(FormTextInput)[1]
                .props.onChangeText('novo')
        })
        await save()
        expect(onClose).not.toHaveBeenCalled()
        expect(
            renderer.root.findAllByType(FormTextInput)[1].props.editable,
        ).toBe(false)
        await save()
        expect(profileEndpoints.updateHandle).toHaveBeenCalledTimes(1)
        expect(synchronizeDatabase).toHaveBeenCalledTimes(2)
        expect(onClose).toHaveBeenCalledTimes(1)
    })

    it('shows an inline error and leaves the name unchanged on conflict', async () => {
        const user = makeUser()
        jest.mocked(profileEndpoints.updateHandle).mockRejectedValue({
            isAxiosError: true,
            response: { status: 409 },
        })
        await act(async () => {
            renderer = create(
                <EditHandleModal currentUser={user} onClose={jest.fn()} />,
            )
        })
        act(() => {
            renderer.root
                .findAllByType(FormTextInput)[0]
                .props.onChangeText('Maria')
            renderer.root
                .findAllByType(FormTextInput)[1]
                .props.onChangeText('taken')
        })
        await save()
        expect(
            renderer.root.findByProps({
                children: 'Identifier is unavailable.',
            }),
        ).toBeTruthy()
        expect(user.name).toBe('Ana')
        expect(synchronizeDatabase).not.toHaveBeenCalled()
    })
})
