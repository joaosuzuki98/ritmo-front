import { isAxiosError } from 'axios'
import * as Keychain from 'react-native-keychain'
import { z } from 'zod'

import { API_BASE_URL } from '../../constants/api'
import { synchronizeDatabase } from '../../database/sync/synchronize'
import { createApi } from '../api'
import { getValidAccessToken } from '../authSession'

const api = createApi({ baseUrl: () => API_BASE_URL })
const operationSchema = z.discriminatedUnion('type', [
    z.object({
        type: z.literal('redeem'),
        value: z.string().min(1),
        key: z.string().uuid(),
    }),
    z.object({
        type: z.literal('purchase'),
        value: z.enum(['mars', 'venus', 'sun']),
        key: z.string().uuid(),
    }),
])
type ShopOperation = z.infer<typeof operationSchema>
type ShopInput =
    | { type: 'redeem'; value: string }
    | { type: 'purchase'; value: 'mars' | 'venus' | 'sun' }

export const executeShopOperation = async (
    userId: string,
    input: ShopInput,
) => {
    const service = `com.ritmo.shop.pending.${userId}`
    const token = await getValidAccessToken()
    if (!token) throw new Error('AUTH_REQUIRED')
    const headers = { Authorization: `Bearer ${token}` }
    const stored = await Keychain.getGenericPassword({ service })
    let operation: ShopOperation
    if (stored) {
        operation = operationSchema.parse(JSON.parse(stored.password))
        if (operation.type !== input.type || operation.value !== input.value)
            throw new Error('SHOP_PENDING_OTHER')
    } else {
        const response = await api.post('/shop/operation-key', undefined, {
            headers,
        })
        const key = z
            .object({ key: z.string().uuid() })
            .parse(response.data).key
        operation = { ...input, key }
        const saved = await Keychain.setGenericPassword(
            userId,
            JSON.stringify(operation),
            {
                service,
                accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
            },
        )
        if (!saved) throw new Error('SHOP_STORAGE_FAILED')
    }
    try {
        await api.post(
            operation.type === 'redeem'
                ? '/redeem-codes/redeem'
                : '/shop/mascots/purchase',
            operation.type === 'redeem'
                ? { code: operation.value }
                : { mascot: operation.value },
            { headers: { ...headers, 'Idempotency-Key': operation.key } },
        )
    } catch (error) {
        if (
            isAxiosError(error) &&
            error.response &&
            [403, 409, 422].includes(error.response.status)
        ) {
            await Keychain.resetGenericPassword({ service })
            const problem = z
                .object({ code: z.string() })
                .safeParse(error.response.data)
            if (problem.success) throw new Error(problem.data.code)
        }
        throw error
    }
    try {
        await synchronizeDatabase({ baseUrl: API_BASE_URL })
    } catch {
        throw new Error('SHOP_SYNC_PENDING')
    }
    await Keychain.resetGenericPassword({ service })
}
