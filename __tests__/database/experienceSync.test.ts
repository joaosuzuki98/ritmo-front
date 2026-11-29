import { createPushChanges } from '../../src/database/sync/pushChanges'

const emptyChanges = () => ({ created: [], updated: [], deleted: [] })

describe('experience sync', () => {
    it('sends completion records but not locally calculated XP', async () => {
        const post = jest.fn().mockResolvedValue({ status: 204 })
        const onCompletionChangesPushed = jest.fn()
        const push = createPushChanges({
            api: { post } as never,
            path: '/sync/push',
            onCompletionChangesPushed,
        })
        await push({
            lastPulledAt: 10,
            changes: {
                users: {
                    ...emptyChanges(),
                    updated: [
                        {
                            id: 'user-1',
                            name: 'Ana',
                            total_points: 10,
                            _changed: 'name,total_points',
                            _status: 'updated',
                        },
                    ],
                },
                completion_records: {
                    ...emptyChanges(),
                    created: [{ id: 'completion-1', status: 'completed' }],
                },
            },
        } as never)

        const sent = post.mock.calls[0][1].changes
        expect(sent.users.updated).toEqual([
            { id: 'user-1', name: 'Ana', _changed: 'name', _status: 'updated' },
        ])
        expect(sent.completion_records.created).toHaveLength(1)
        expect(onCompletionChangesPushed).toHaveBeenCalledTimes(1)
    })

    it('requests reconciliation for old local XP-only changes', async () => {
        const post = jest.fn().mockResolvedValue({ status: 204 })
        const onCompletionChangesPushed = jest.fn()
        const push = createPushChanges({
            api: { post } as never,
            path: '/sync/push',
            onCompletionChangesPushed,
        })
        await push({
            lastPulledAt: 10,
            changes: {
                users: {
                    ...emptyChanges(),
                    updated: [
                        {
                            id: 'user-1',
                            total_points: 50,
                            _changed: 'total_points',
                        },
                    ],
                },
            },
        } as never)
        expect(post.mock.calls[0][1].changes.users.updated).toEqual([])
        expect(onCompletionChangesPushed).toHaveBeenCalledTimes(1)
    })
})
