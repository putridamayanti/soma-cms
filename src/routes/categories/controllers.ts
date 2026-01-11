import {FastifyRequest} from "fastify";
import categoryService from "./services";
import {ObjectId} from "@fastify/mongodb";

export const getCategoriesByQuery = async (
    request: FastifyRequest<{
        Querystring: { page?: number; limit?: number; search?: string }
    }>,
) => {
    const { page = 1, limit = 10, search } = request.query
    return await categoryService(request.server)
        .findAll({page, limit, search})
}

export const createCategory = async (
    request: FastifyRequest | any
) => {
    const result = await categoryService(request.server).create(request.body);
    if (!result.acknowledged) {
        return { error: 'Failed to create Category' }
    }

    request._id = result.insertedId

    return { data: request }
}

export const getCategory = async (
    request: FastifyRequest | any
) => {
    const filter = { _id: new ObjectId(request.params.id) };
    const result = await categoryService(request.server).findOne(filter);

    return { data: result }
}

export const updateCategory = async (
    request: FastifyRequest | any
) => {
    const result = await categoryService(request.server).update(
        request.params.id,
        request.body
    )

    return { data: result }
}

export const deleteCategory = async (
    request: FastifyRequest | any
) => {
    const result = await categoryService(request.server).remove(request.params.id);

    return { data: result }
}
