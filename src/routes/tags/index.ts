import { FastifyPluginAsync } from 'fastify';
import {createTag, deleteTag, getTag, getTagsByQuery, updateTag} from "./controllers";

const TagRoute: FastifyPluginAsync = async (fastify, opts): Promise<void> => {
    fastify.get('/', getTagsByQuery);
    fastify.post('/', createTag);
    fastify.get('/:id', getTag);
    fastify.patch('/:id', updateTag);
    fastify.delete('/:id', deleteTag);
};

export default TagRoute;
