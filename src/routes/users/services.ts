import {FastifyInstance} from "fastify";
import {ObjectId} from "@fastify/mongodb";

export function userService(fastify: FastifyInstance) {
    const collection = fastify.mongo.db!.collection('users')

    return {
        findAll: async ({ page, limit, search}: {
            page: number
            limit: number
            search?: string
        }) => {
            const filter = search
                ? {
                    $or: [
                        { name: { $regex: search, $options: 'i' } },
                        { email: { $regex: search, $options: 'i' } }
                    ]
                }
                : {}
            const skip = (page - 1) * limit

            const [items, total] = await Promise.all([
                collection.find(filter).skip(skip).limit(limit).toArray(),
                collection.countDocuments()
            ])

            return {
                data: items,
                meta: {
                    page,
                    limit,
                    total,
                    totalPages: Math.ceil(total / limit)
                }
            }
        },

        findOne: (filter: any) =>
            collection.findOne(filter, { projection: { password: 0 } }),

        findById: (id: string) =>
            collection.findOne({ _id: new ObjectId(id) }),

        create: async (data: any) => {
            const params = {
                ...data,
                createdAt: new Date(),
                updatedAt: new Date()
            }
            await collection.insertOne(params);

            delete params.password;

            return params
        },

        update: (id: string, data: any) =>
            collection.updateOne(
                { _id: new ObjectId(id) },
                { $set: data }
            ),

        remove: (id: string) =>
            collection.deleteOne({ _id: new ObjectId(id) })
    }
}

export default userService;
