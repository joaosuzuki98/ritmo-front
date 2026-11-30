import { z } from 'zod'

import { API_BASE_URL } from '../../constants/api'
import { createApi } from '../api'
import { getValidAccessToken } from '../authSession'

const profileApi = createApi({ baseUrl: () => API_BASE_URL })
const handleResponseSchema = z.object({ handle: z.string() })
const availabilitySchema = handleResponseSchema.extend({
    available: z.boolean(),
})

const authorization = async () => {
    const token = await getValidAccessToken()
    if (!token) throw new Error('AUTH_REQUIRED')
    return { Authorization: `Bearer ${token}` }
}

export const profileEndpoints = {
    checkHandle: async (handle: string) =>
        availabilitySchema.parse(
            (
                await profileApi.get('/profile/handle/availability', {
                    params: { handle },
                    headers: await authorization(),
                })
            ).data,
        ),
    updateHandle: async (handle: string) =>
        handleResponseSchema.parse(
            (
                await profileApi.patch(
                    '/profile/handle',
                    { handle },
                    { headers: await authorization() },
                )
            ).data,
        ),
}
