import { AppState, type AppStateStatus } from 'react-native'
import NetInfo from '@react-native-community/netinfo'

import { database } from '../index'
import {
    isApplyingRemoteChanges,
    synchronizeDatabase,
    type SynchronizeOptions,
} from './synchronize'

const completionSyncDelayMs = 500

export type SyncManagerOptions = SynchronizeOptions & {
    onError?: (error: unknown) => void
}

export const createSyncManager = ({
    onError,
    ...synchronizeOptions
}: SyncManagerOptions) => {
    let isSyncing = false
    let syncRequested = false
    let stopped = true
    let isConnected: boolean | null = null
    let wasConnected = false
    let removeAppStateListener: (() => void) | undefined
    let removeNetworkListener: (() => void) | undefined
    let removeCompletionListener: (() => void) | undefined
    let completionTimer: ReturnType<typeof setTimeout> | undefined

    const runSynchronization = async (): Promise<void> => {
        if (isSyncing) {
            syncRequested = true
            return
        }

        isSyncing = true
        try {
            do {
                syncRequested = false
                await synchronizeDatabase(synchronizeOptions)
            } while (syncRequested && !stopped && isConnected !== false)
        } finally {
            isSyncing = false
        }
    }

    const triggerSynchronization = (): void => {
        runSynchronization().catch(error => {
            if (!stopped) onError?.(error)
        })
    }

    const handleAppStateChange = (state: AppStateStatus): void => {
        if (!stopped && state === 'active' && isConnected !== false)
            triggerSynchronization()
    }

    const start = (): void => {
        if (!stopped) return
        stopped = false
        const completionSubscription = database
            .withChangesForTables(['completion_records'])
            .subscribe(changes => {
                if (
                    !changes ||
                    isApplyingRemoteChanges() ||
                    !changes.some(
                        ({ record }) => record._raw._status !== 'synced',
                    )
                )
                    return

                if (completionTimer) clearTimeout(completionTimer)
                completionTimer = setTimeout(() => {
                    completionTimer = undefined
                    if (!stopped && isConnected !== false)
                        triggerSynchronization()
                }, completionSyncDelayMs)
            })
        removeCompletionListener = () => completionSubscription.unsubscribe()
        removeAppStateListener = AppState.addEventListener(
            'change',
            handleAppStateChange,
        ).remove
        removeNetworkListener = NetInfo.addEventListener(state => {
            if (stopped) return
            isConnected =
                state.isConnected === false ||
                state.isInternetReachable === false
                    ? false
                    : state.isConnected
            if (isConnected === true && !wasConnected) triggerSynchronization()
            wasConnected = isConnected === true
        })
        triggerSynchronization()
    }

    const stop = (): void => {
        stopped = true
        syncRequested = false
        if (completionTimer) clearTimeout(completionTimer)
        completionTimer = undefined
        removeCompletionListener?.()
        removeAppStateListener?.()
        removeNetworkListener?.()
        removeAppStateListener = undefined
        removeNetworkListener = undefined
        removeCompletionListener = undefined
    }

    return { runSynchronization, start, stop }
}
