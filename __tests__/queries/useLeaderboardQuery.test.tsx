import { useIsFocused } from '@react-navigation/native'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, create } from 'react-test-renderer'
import type { ReactTestRenderer } from 'react-test-renderer'

import { synchronizeDatabase } from '../../src/database/sync/synchronize'
import { useLeaderboardQuery } from '../../src/queries/useLeaderboardQuery'
import { leaderboardEndpoints } from '../../src/services/endpoints/leaderboard'

jest.mock('@react-navigation/native', () => ({ useIsFocused: jest.fn() }))
jest.mock('../../src/constants/api', () => ({
    API_BASE_URL: 'https://example.test',
}))
jest.mock('../../src/database/sync/synchronize', () => ({
    synchronizeDatabase: jest.fn(),
}))
jest.mock('../../src/services/endpoints/leaderboard', () => ({
    leaderboardEndpoints: { list: jest.fn() },
}))

const TestScreen = () => {
    useLeaderboardQuery('user-1', 1)
    return null
}

describe('leaderboard focus refresh', () => {
    let renderer: ReactTestRenderer
    let client: QueryClient

    beforeEach(() => {
        jest.clearAllMocks()
        client = new QueryClient({
            defaultOptions: { queries: { retry: false } },
        })
        jest.mocked(useIsFocused).mockReturnValue(true)
        jest.mocked(synchronizeDatabase).mockResolvedValue(undefined)
        jest.mocked(leaderboardEndpoints.list).mockResolvedValue({} as never)
    })

    afterEach(() => {
        act(() => renderer?.unmount())
        client.clear()
    })

    it('syncs before fetching and repeats when the screen regains focus', async () => {
        let finish: () => void = () => undefined
        jest.mocked(synchronizeDatabase).mockImplementationOnce(
            () =>
                new Promise<void>(resolve => {
                    finish = resolve
                }),
        )
        const screen = () => (
            <QueryClientProvider client={client}>
                <TestScreen />
            </QueryClientProvider>
        )
        await act(async () => {
            renderer = create(screen())
        })
        expect(synchronizeDatabase).toHaveBeenCalledTimes(1)
        expect(leaderboardEndpoints.list).not.toHaveBeenCalled()
        await act(async () => {
            finish()
            await Promise.resolve()
        })
        expect(leaderboardEndpoints.list).toHaveBeenCalledWith(1)

        jest.mocked(useIsFocused).mockReturnValue(false)
        await act(async () => renderer.update(screen()))
        jest.mocked(useIsFocused).mockReturnValue(true)
        await act(async () => renderer.update(screen()))
        expect(synchronizeDatabase).toHaveBeenCalledTimes(2)
        expect(leaderboardEndpoints.list).toHaveBeenCalledTimes(2)
    })
})
