import {FastifyRequest} from "fastify";
import userService from "./services";
import {ObjectId} from "@fastify/mongodb";
import bcrypt from 'bcrypt'

export const getUsersByQuery = async (
    request: FastifyRequest<{
        Querystring: { page?: number; limit?: number; search?: string }
    }>,
) => {
    const { page = 1, limit = 10, search } = request.query
    return await userService(request.server)
        .findAll({page, limit, search})
}

export const createUser = async (
    request: FastifyRequest | any
) => {
    const hashedPassword = await bcrypt.hash(request.body.password, 10)

    const result = await userService(request.server).create({
        ...request.body,
        password: hashedPassword
    });
    if (!result._id) {
        return { error: 'Failed to create user' }
    }

    request.body._id = result.insertedId

    delete request.body.password;

    return { data: result }
}

export const getUser = async (
    request: FastifyRequest | any
) => {
    const filter = { _id: new ObjectId(request.params.id) };
    const result = await userService(request.server).findOne(filter);

    return { data: result }
}

export const updateUser = async (
    request: FastifyRequest | any
) => {
    const result = await userService(request.server).update(
        request.params.id,
        request.body
    )

    return { data: result }
}

export const deleteUser = async (
    request: FastifyRequest | any
) => {
    const result = await userService(request.server).remove(request.params.id);

    return { data: result }
}
