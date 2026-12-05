import type { RequestHandler } from "express"
import type { ZodError, ZodType } from "zod"

interface RequestSchemas {
    body?: ZodType
    params?: ZodType
    query?: ZodType
}

export interface ValidationIssue {
    path: string
    message: string
}

function toIssues(error: ZodError): ValidationIssue[] {
    return error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
    }))
}

export function validate(schemas: RequestSchemas): RequestHandler {
    return (req, res, next) => {
        if (schemas.params) {
            const result = schemas.params.safeParse(req.params)
            if (!result.success) {
                res.status(400).json({
                    message: "Invalid route parameters",
                    errors: toIssues(result.error),
                })
                return
            }
            req.params = result.data as typeof req.params
        }

        if (schemas.query) {
            const result = schemas.query.safeParse(req.query)
            if (!result.success) {
                res.status(400).json({
                    message: "Invalid query parameters",
                    errors: toIssues(result.error),
                })
                return
            }
            req.query = result.data as typeof req.query
        }

        if (schemas.body) {
            const result = schemas.body.safeParse(req.body)
            if (!result.success) {
                res.status(422).json({
                    message: "Invalid request body",
                    errors: toIssues(result.error),
                })
                return
            }
            req.body = result.data
        }

        next()
    }
}