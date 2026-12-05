import { type RequestHandler, Router } from 'express'
import { validate } from '../midleware/validate'
import { createPostBodyDTO, idParamDTO, postQueryDTO } from '../dto/index'
import type { PostHandlerContract } from '../handlers/post'

export function createPostRouter(handler: PostHandlerContract, requireAuth: RequestHandler){
    const router = Router()
    router.get('/', validate({ query: postQueryDTO }), handler.getPosts)
    router.get('/:id', validate({ params: idParamDTO }), handler.getPostById)
    router.post('/',requireAuth,validate({ body: createPostBodyDTO }),handler.createPost)
    return router
}