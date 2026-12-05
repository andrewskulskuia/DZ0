import { z } from 'zod'

export const idParamDTO = z.object({
  id: z.string().trim().min(1),
})

export type IdParamDTO = z.infer<typeof idParamDTO>