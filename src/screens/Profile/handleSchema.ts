import { z } from 'zod'

export const handleSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, 'Please enter your name using at least 2 characters.')
        .max(100, 'Name must contain at most 100 characters.'),
    handle: z.union([
        z.literal(''),
        z
            .string()
            .trim()
            .toLowerCase()
            .min(3, 'Use 3 to 30 letters, numbers, dots or underscores.')
            .max(30, 'Use 3 to 30 letters, numbers, dots or underscores.')
            .regex(
                /^[a-z0-9_.]+$/,
                'Use 3 to 30 letters, numbers, dots or underscores.',
            ),
    ]),
})

export type HandleFormData = z.infer<typeof handleSchema>
