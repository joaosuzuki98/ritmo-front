import { act, create } from 'react-test-renderer'
import type { ReactTestRenderer } from 'react-test-renderer'

import type { User } from '../../src/database'
import { UserProfileFlow } from '../../src/navigation/UserProfileFlow'
import { UserProfileScreen } from '../../src/screens/UserProfile/UserProfileScreen'

jest.mock('../../src/screens/UserProfile/UserProfileScreen', () => ({
    UserProfileScreen: () => null,
}))

describe('UserProfileFlow', () => {
    it('returns through visited profiles before closing', () => {
        let renderer!: ReactTestRenderer
        const onClose = jest.fn()
        const onOpenOwnProfile = jest.fn()
        const first = { id: 'a', name: 'A', handle: 'aaa', mascotType: null }
        const second = { id: 'b', name: 'B', handle: 'bbb', mascotType: null }
        act(() => {
            renderer = create(
                <UserProfileFlow
                    currentUser={{ id: 'me' } as User}
                    initialUser={first}
                    totalAccessDays={1}
                    onMenuPress={jest.fn()}
                    onClose={onClose}
                    onOpenOwnProfile={onOpenOwnProfile}
                />,
            )
        })
        act(() =>
            renderer.root
                .findByType(UserProfileScreen)
                .props.onOpenUserProfile(second),
        )
        expect(renderer.root.findByType(UserProfileScreen).props.user).toEqual(
            second,
        )
        act(() => renderer.root.findByType(UserProfileScreen).props.onBack())
        expect(renderer.root.findByType(UserProfileScreen).props.user).toEqual(
            first,
        )
        act(() => renderer.root.findByType(UserProfileScreen).props.onBack())
        expect(onClose).toHaveBeenCalledTimes(1)
        act(() => renderer.unmount())
    })
})
