import { AppState } from 'react-native'
import NetInfo from '@react-native-community/netinfo'

import { database } from '../../src/database'
import { createSyncManager } from '../../src/database/sync/syncManager'
import {
    isApplyingRemoteChanges,
    synchronizeDatabase,
} from '../../src/database/sync/synchronize'

jest.mock('../../src/database', () => ({
    database: { withChangesForTables: jest.fn() },
}))
jest.mock('../../src/database/sync/synchronize', () => ({
    isApplyingRemoteChanges: jest.fn(),
    synchronizeDatabase: jest.fn(),
}))
jest.mock('@react-native-community/netinfo', () => ({
    __esModule: true,
    default: { addEventListener: jest.fn() },
}))

type Change = { record: { _raw: { _status: string } } }

describe('completion synchronization manager', () => {
    let notify: (changes: Change[] | null) => void
    let network: (state: {
        isConnected: boolean | null
        isInternetReachable?: boolean | null
    }) => void
    let unsubscribe: jest.Mock
    let manager: ReturnType<typeof createSyncManager>
    const sync = jest.mocked(synchronizeDatabase)
    const isRemote = jest.mocked(isApplyingRemoteChanges)

    const emitChange = (status: string) =>
        notify([{ record: { _raw: { _status: status } } }])

    beforeEach(async () => {
        jest.useFakeTimers()
        jest.clearAllMocks()
        unsubscribe = jest.fn()
        jest.mocked(database.withChangesForTables).mockImplementation(
            () =>
                ({
                    subscribe: (callback: typeof notify) => {
                        notify = callback
                        callback(null)
                        return { unsubscribe }
                    },
                } as never),
        )
        jest.mocked(NetInfo.addEventListener).mockImplementation(callback => {
            network = callback as typeof network
            return jest.fn()
        })
        jest.spyOn(AppState, 'addEventListener').mockReturnValue({
            remove: jest.fn(),
        } as never)
        isRemote.mockReturnValue(false)
        sync.mockResolvedValue(undefined)
        manager = createSyncManager({ baseUrl: 'https://example.test' })
        manager.start()
        await Promise.resolve()
        await Promise.resolve()
        sync.mockClear()
    })

    afterEach(() => {
        manager.stop()
        jest.restoreAllMocks()
        jest.useRealTimers()
    })

    it('groups local completions and ignores remote and synced records', async () => {
        isRemote.mockReturnValue(true)
        emitChange('updated')
        isRemote.mockReturnValue(false)
        emitChange('synced')
        await jest.advanceTimersByTimeAsync(600)
        expect(sync).not.toHaveBeenCalled()

        emitChange('created')
        emitChange('updated')
        emitChange('deleted')
        await jest.advanceTimersByTimeAsync(499)
        expect(sync).not.toHaveBeenCalled()
        await jest.advanceTimersByTimeAsync(1)
        expect(sync).toHaveBeenCalledTimes(1)
    })

    it('keeps changes pending while offline and retries on reconnect', async () => {
        network({ isConnected: false })
        emitChange('created')
        await jest.advanceTimersByTimeAsync(500)
        expect(sync).not.toHaveBeenCalled()
        network({ isConnected: true })
        await Promise.resolve()
        expect(sync).toHaveBeenCalledTimes(1)
    })

    it('waits for internet reachability when connected to a network', async () => {
        network({ isConnected: true, isInternetReachable: false })
        emitChange('created')
        await jest.advanceTimersByTimeAsync(500)
        expect(sync).not.toHaveBeenCalled()
        network({ isConnected: true, isInternetReachable: true })
        await Promise.resolve()
        expect(sync).toHaveBeenCalledTimes(1)
    })

    it('reports a failed sync and retries when the connection returns', async () => {
        const onError = jest.fn()
        manager.stop()
        manager = createSyncManager({
            baseUrl: 'https://example.test',
            onError,
        })
        manager.start()
        await Promise.resolve()
        await Promise.resolve()
        sync.mockClear()
        sync.mockRejectedValueOnce(new Error('network failure'))
        emitChange('updated')
        await jest.advanceTimersByTimeAsync(500)
        expect(onError).toHaveBeenCalledWith(expect.any(Error))
        network({ isConnected: false })
        network({ isConnected: true })
        await Promise.resolve()
        expect(sync).toHaveBeenCalledTimes(2)
    })

    it('runs another sync when a local change occurs during a sync', async () => {
        let finish: () => void = () => undefined
        sync.mockImplementationOnce(
            () =>
                new Promise<void>(resolve => {
                    finish = resolve
                }),
        )
        emitChange('created')
        await jest.advanceTimersByTimeAsync(500)
        emitChange('updated')
        await jest.advanceTimersByTimeAsync(500)
        expect(sync).toHaveBeenCalledTimes(1)
        finish()
        await Promise.resolve()
        await Promise.resolve()
        expect(sync).toHaveBeenCalledTimes(2)
    })

    it('unsubscribes and cancels delayed work when stopped', async () => {
        emitChange('created')
        manager.stop()
        await jest.advanceTimersByTimeAsync(500)
        expect(sync).not.toHaveBeenCalled()
        expect(unsubscribe).toHaveBeenCalledTimes(1)
    })
})
