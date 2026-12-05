import { z } from 'zod'

export const loginBodyDTO = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
})

export type LoginBodyDTO = z.infer<typeof loginBodyDTO>