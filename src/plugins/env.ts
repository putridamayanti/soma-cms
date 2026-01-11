import fp from 'fastify-plugin'
import fastifyEnv from '@fastify/env'

export default fp(async (fastify) => {
    await fastify.register(fastifyEnv, {
        dotenv: true,
        schema: {
            type: 'object',
            required: ['MONGODB_URI', 'MONGODB_DATABASE'],
            properties: {
                PORT: {
                    type: 'number',
                    default: 3000
                },
                MONGODB_URI: {
                    type: 'string'
                },
                MONGODB_DATABASE: {
                    type: 'string'
                }
            }
        }
    })
})
