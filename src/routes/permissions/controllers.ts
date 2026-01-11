import {FastifyRequest} from "fastify";
import permissionService from "./services";
import {ObjectId} from "@fastify/mongodb";

export const getPermissionsByQuery = async (
    request: FastifyRequest<{
        Querystring: { page?: number; limit?: number; search?: string }
    }>,
) => {
    const { page = 1, limit = 10, search } = request.query
    return await permissionService(request.server)
        .findAll({page, limit, search})
}

export const createPermission = async (
    request: FastifyRequest | any
) => {
    const result = await permissionService(request.server).create(request.body);
    if (!result.acknowledged) {
        return { error: 'Failed to create Permission' }
    }

    request._id = result.insertedId

    return { data: request }
}

export const getPermission = async (
    request: FastifyRequest | any
) => {
    const filter = { _id: new ObjectId(request.params.id) };
    const result = await permissionService(request.server).findOne(filter);

    return { data: result }
}

export const updatePermission = async (
    request: FastifyRequest | any
) => {
    const result = await permissionService(request.server).update(
        request.params.id,
        request.body
    )

    return { data: result }
}

export const deletePermission = async (
    request: FastifyRequest | any
) => {
    const result = await permissionService(request.server).remove(request.params.id);

    return { data: result }
}
