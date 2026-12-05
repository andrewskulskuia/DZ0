import { z } from 'zod'

export const createPostBodyDTO = z.object({
  title: z.string().trim().min(1),
  content: z.string().trim().min(1),
  category: z.string().trim().min(1),
  author: z.string().trim().optional(),
})

export type CreatePostBodyDTO = z.infer<typeof createPostBodyDTO>