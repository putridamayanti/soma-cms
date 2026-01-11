import { FastifyPluginAsync } from 'fastify';
import {createRole, deleteRole, getRole, getRolesByQuery, updateRole} from "./controllers";

const RoleRoute: FastifyPluginAsync = async (fastify, opts): Promise<void> => {
    fastify.get('/', getRolesByQuery);
    fastify.post('/', createRole);
    fastify.get('/:id', getRole);
    fastify.patch('/:id', updateRole);
    fastify.delete('/:id', deleteRole);
};

export default RoleRoute;
