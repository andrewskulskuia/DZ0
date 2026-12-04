import { type RequestHandler, Router } from 'express'
import type { PostHandlerContract } from '../transport/handlers/post.js'

export function createPostRouter(
    handler: PostHandlerContract,
    requireAuth: RequestHandler,
) {
    const router = Router()

    router.get('/', handler.getPosts)
    router.get('/:id', handler.getPostById)
    router.post('/', requireAuth, handler.createPost)

    return router
}