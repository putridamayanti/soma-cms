import {FastifyRequest} from "fastify";
import roleService from "./services";
import {ObjectId} from "@fastify/mongodb";

export const getRolesByQuery = async (
    request: FastifyRequest<{
        Querystring: { page?: number; limit?: number; search?: string }
    }>,
) => {
    const { page = 1, limit = 10, search } = request.query
    return await roleService(request.server)
        .findAll({page, limit, search})
}

export const createRole = async (
    request: FastifyRequest | any
) => {
    const result = await roleService(request.server).create(request.body);
    if (!result.acknowledged) {
        return { error: 'Failed to create Role' }
    }

    request._id = result.insertedId

    return { data: request }
}

export const getRole = async (
    request: FastifyRequest | any
) => {
    const filter = { _id: new ObjectId(request.params.id) };
    const result = await roleService(request.server).findOne(filter);

    return { data: result }
}

export const updateRole = async (
    request: FastifyRequest | any
) => {
    const result = await roleService(request.server).update(
        request.params.id,
        request.body
    )

    return { data: result }
}

export const deleteRole = async (
    request: FastifyRequest | any
) => {
    const result = await roleService(request.server).remove(request.params.id);

    return { data: result }
}
