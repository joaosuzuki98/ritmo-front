import { useMutation } from '@tanstack/react-query'
import { executeShopOperation } from '../services/endpoints/shop'

export const useShopMutation = (userId: string) =>
    useMutation({
        mutationFn: (input: Parameters<typeof executeShopOperation>[1]) =>
            executeShopOperation(userId, input),
        retry: false,
    })
