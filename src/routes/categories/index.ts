import { FastifyPluginAsync } from 'fastify';
import {
    createCategory,
    deleteCategory,
    getCategoriesByQuery,
    getCategory,
    updateCategory
} from "./controllers";

const CategoryRoute: FastifyPluginAsync = async (fastify, opts): Promise<void> => {
    fastify.get('/', getCategoriesByQuery);
    fastify.post('/', createCategory);
    fastify.get('/:id', getCategory);
    fastify.patch('/:id', updateCategory);
    fastify.delete('/:id', deleteCategory);
};

export default CategoryRoute;
