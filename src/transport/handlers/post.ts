import type { Request, Response } from 'express'
import type { CreatePostDTO, PostQueryDTO } from '../../dto/dto.js'

export interface PostHandlerContract {
    getPosts: (req: Request, res: Response) => Promise<Response | void>
    getPostById: (req: Request, res: Response) => Promise<Response | void>
    createPost: (req: Request, res: Response) => Promise<Response | void>
}

export function createPostHandler(postService: any): PostHandlerContract {
    return {
        async getPosts(req, res) {
            const query = req.query as unknown as PostQueryDTO
            const take = query.take ? Number(query.take) : 10
            const category = typeof query.category === 'string' ? query.category : undefined
            const posts = await postService.getAllPosts(category, take)
            return res.json(posts)
        },

        async getPostById(req, res) {
            const id = req.params.id
            const post = await postService.getPostById(id)

            if (!post) {
                return res.status(404).json({ error: 'Post not found!' })
            }

            return res.json(post)
        },

        async createPost(req, res) {
            const { title, content, author, category } = req.body as CreatePostDTO

            if (!title || !content || !category) {
                return res.status(422).json({ error: 'All fields are required!' })
            }

            const newPost = await postService.createPost({
                title,
                content,
                author,
                category,
                userId: res.locals.userId,
            })
            return res.status(201).json(newPost)
        },
    }
}