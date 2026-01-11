import { FastifyPluginAsync } from 'fastify';
import {createPermission, deletePermission, getPermission, getPermissionsByQuery, updatePermission} from "./controllers";

const PermissionRoute: FastifyPluginAsync = async (fastify, opts): Promise<void> => {
    fastify.get('/', getPermissionsByQuery);
    fastify.post('/', createPermission);
    fastify.get('/:id', getPermission);
    fastify.patch('/:id', updatePermission);
    fastify.delete('/:id', deletePermission);
};

export default PermissionRoute;
