import { z } from 'zod'

const mascotListSchema = z.array(z.enum(['mars', 'venus', 'sun']))

export const parseOwnedMascots = (value?: string | null) => {
    if (!value) return []
    try {
        const result = mascotListSchema.safeParse(JSON.parse(value))
        return result.success ? result.data : []
    } catch {
        return []
    }
}
