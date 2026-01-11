import {FastifyRequest} from "fastify";
import tagService from "./services";
import {ObjectId} from "@fastify/mongodb";

export const getTagsByQuery = async (
    request: FastifyRequest<{
        Querystring: { page?: number; limit?: number; search?: string }
    }>,
) => {
    const { page = 1, limit = 10, search } = request.query
    return await tagService(request.server)
        .findAll({page, limit, search})
}

export const createTag = async (
    request: FastifyRequest | any
) => {
    const result = await tagService(request.server).create(request.body);
    if (!result.acknowledged) {
        return { error: 'Failed to create Tag' }
    }

    request._id = result.insertedId

    return { data: request }
}

export const getTag = async (
    request: FastifyRequest | any
) => {
    const filter = { _id: new ObjectId(request.params.id) };
    const result = await tagService(request.server).findOne(filter);

    return { data: result }
}

export const updateTag = async (
    request: FastifyRequest | any
) => {
    const result = await tagService(request.server).update(
        request.params.id,
        request.body
    )

    return { data: result }
}

export const deleteTag = async (
    request: FastifyRequest | any
) => {
    const result = await tagService(request.server).remove(request.params.id);

    return { data: result }
}
