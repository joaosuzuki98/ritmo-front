import { z } from 'zod'

import { API_BASE_URL } from '../../constants/api'
import { createApi } from '../api'
import { getValidAccessToken } from '../authSession'

const api = createApi({ baseUrl: () => API_BASE_URL })

const entrySchema = z.object({
    id: z.string(),
    name: z.string(),
    handle: z.string(),
    mascotType: z.string().nullable(),
    totalPoints: z.number(),
    position: z.number().int().positive(),
})

const pageSchema = z.object({
    data: z.array(entrySchema),
    page: z.number().int(),
    pageSize: z.number().int(),
    totalItems: z.number().int(),
    totalPages: z.number().int(),
    currentUser: entrySchema,
})

export type LeaderboardEntry = z.infer<typeof entrySchema>

export const leaderboardEndpoints = {
    list: async (page: number) => {
        const token = await getValidAccessToken()
        if (!token) throw new Error('AUTH_REQUIRED')
        const response = await api.get('/leaderboard', {
            headers: { Authorization: `Bearer ${token}` },
            params: { page, pageSize: 20 },
        })
        return pageSchema.parse(response.data)
    },
}
