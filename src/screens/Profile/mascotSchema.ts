import { z } from 'zod'

export const mascotSchema = z.object({
    name: z
        .string()
        .trim()
        .max(30, 'Mascot name must contain at most 30 characters.'),
})

export type MascotFormData = z.infer<typeof mascotSchema>
