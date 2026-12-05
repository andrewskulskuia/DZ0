import { z } from 'zod'

export const registerBodyDTO = z.object({
    email: z.string().trim().email(),
    password: z.string().min(6),
})

export type RegisterBodyDTO = z.infer<typeof registerBodyDTO>