import { z } from 'zod'

export const postQueryDTO = z.object({
  take: z.coerce.number().int().positive().max(100).optional(),
  category: z.string().trim().optional(),
})

export type PostQueryDTO = z.infer<typeof postQueryDTO>