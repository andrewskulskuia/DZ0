import { z } from 'zod'

export const CreateCategoryBodyDTO = z.object({
  name: z.string().trim().min(1),
})

export type CreateCategoryBodyDTO = z.infer<typeof CreateCategoryBodyDTO>