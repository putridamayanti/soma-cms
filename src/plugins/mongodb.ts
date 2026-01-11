import fp from 'fastify-plugin'
import fastifyMongo from '@fastify/mongodb'

export default fp(async (fastify: any) => {
    fastify.register(fastifyMongo, {
        url: fastify.config.MONGODB_URI,
        database: fastify.config.MONGODB_DATABASE,
        forceClose: true
    })
})
