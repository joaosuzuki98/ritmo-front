import { synchronize } from '@nozbe/watermelondb/sync'

import { database } from '../index'
import { createApi } from '../../services/api'
import { getValidAccessToken } from '../../services/authSession'
import { createPullChanges } from './pullChanges'
import { createPushChanges } from './pushChanges'
import { preserveLocalAccess } from './preserveLocalAccess'

export type SynchronizeOptions = {
    baseUrl: string
    getAuthToken?: () => Promise<string | null>
    pullPath?: string
    pushPath?: string
}

let lastSynchronization: Promise<void> | undefined
let applyingRemoteChanges = false

export const isApplyingRemoteChanges = () => applyingRemoteChanges

export const synchronizeDatabase = async ({
    baseUrl,
    getAuthToken = getValidAccessToken,
    pullPath = '/sync/pull',
    pushPath = '/sync/push',
}: SynchronizeOptions): Promise<void> => {
    const previous = lastSynchronization
    const current = (async () => {
        if (previous) {
            try {
                await previous
            } catch {
                // A new synchronization must still be attempted after a failure.
            }
        }
        const api = createApi({ baseUrl })
        const pullChanges = createPullChanges({
            api,
            path: pullPath,
            getAuthToken,
        })
        let completionChangesPushed = false
        const runSync = async () => {
            try {
                await synchronize({
                    database,
                    pullChanges: async args =>
                        preserveLocalAccess(await pullChanges(args)),
                    onWillApplyRemoteChanges: async () => {
                        applyingRemoteChanges = true
                    },
                    onDidPullChanges: async () => {
                        applyingRemoteChanges = false
                    },
                    pushChanges: createPushChanges({
                        api,
                        path: pushPath,
                        getAuthToken,
                        onCompletionChangesPushed: () => {
                            completionChangesPushed = true
                        },
                    }),
                    migrationsEnabledAtVersion: 1,
                })
            } finally {
                applyingRemoteChanges = false
            }
        }
        await runSync()
        // The server calculates XP during push, after the first pull.
        if (completionChangesPushed) await runSync()
    })()
    lastSynchronization = current
    try {
        await current
    } finally {
        if (lastSynchronization === current) lastSynchronization = undefined
    }
}
