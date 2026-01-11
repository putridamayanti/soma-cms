import {FastifyRequest} from "fastify";
import postService from "./services";
import {ObjectId} from "@fastify/mongodb";

export const getPostsByQuery = async (
    request: FastifyRequest<{
        Querystring: { page?: number; limit?: number; search?: string }
    }>,
) => {
    const { page = 1, limit = 10, search } = request.query
    return await postService(request.server)
        .findAll({page, limit, search})
}

export const createPost = async (
    request: FastifyRequest | any
) => {
    const result = await postService(request.server).create(request.body);
    if (!result.acknowledged) {
        return { error: 'Failed to create Post' }
    }

    request._id = result.insertedId

    return { data: request }
}

export const getPost = async (
    request: FastifyRequest | any
) => {
    const filter = { _id: new ObjectId(request.params.id) };
    const result = await postService(request.server).findOne(filter);

    return { data: result }
}

export const updatePost = async (
    request: FastifyRequest | any
) => {
    const result = await postService(request.server).update(
        request.params.id,
        request.body
    )

    return { data: result }
}

export const deletePost = async (
    request: FastifyRequest | any
) => {
    const result = await postService(request.server).remove(request.params.id);

    return { data: result }
}
