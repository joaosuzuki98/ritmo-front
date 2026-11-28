import { z } from 'zod'

import { API_BASE_URL } from '../../constants/api'
import { createApi } from '../api'
import { getValidAccessToken } from '../authSession'

const api = createApi({ baseUrl: API_BASE_URL })
const friendSchema = z.object({
    id: z.string(),
    name: z.string(),
    handle: z.string(),
    mascotType: z.string().nullable(),
})
const invitationSchema = z.object({ id: z.string(), sender: friendSchema })
const pageSchema = <T extends z.ZodType>(item: T) =>
    z.object({ data: z.array(item), page: z.number(), totalPages: z.number() })
export type Friend = z.infer<typeof friendSchema>
export type FriendInvitation = z.infer<typeof invitationSchema>

const headers = async () => {
    const token = await getValidAccessToken()
    if (!token) throw new Error('AUTH_REQUIRED')
    return { Authorization: `Bearer ${token}` }
}

const loadPages = async <T extends z.ZodType>(path: string, item: T) => {
    const result: z.infer<T>[] = []
    let page = 1
    let totalPages = 1
    while (page <= totalPages) {
        const response = await api.get(path, {
            headers: await headers(),
            params: { page, pageSize: 100 },
        })
        const parsed = pageSchema(item).parse(response.data)
        result.push(...parsed.data)
        totalPages = parsed.totalPages
        page += 1
    }
    return result
}

export const friendsEndpoints = {
    listFriends: () => loadPages('/friends', friendSchema),
    listInvitations: () => loadPages('/friend-invitations', invitationSchema),
    sendInvitation: async (handle: string) => {
        await api.post(
            '/friend-invitations',
            { handle },
            { headers: await headers() },
        )
    },
    decideInvitation: async (id: string, decision: 'accept' | 'reject') => {
        await api.patch(
            `/friend-invitations/${encodeURIComponent(id)}`,
            { decision },
            { headers: await headers() },
        )
    },
}
