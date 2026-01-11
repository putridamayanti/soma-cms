import { FastifyPluginAsync } from 'fastify';
import {createPost, deletePost, getPost, getPostsByQuery, updatePost} from "./controllers";
import {createPostSchema} from "./schema";

const postRoute: FastifyPluginAsync = async (fastify, opts): Promise<void> => {
    fastify.get('/', getPostsByQuery);
    fastify.post('/', {schema: createPostSchema}, createPost);
    fastify.get('/:id', getPost);
    fastify.patch('/:id', updatePost);
    fastify.delete('/:id', deletePost);
};

export default postRoute;
