import { FastifyPluginAsync } from 'fastify';
import {createUser, deleteUser, getUser, getUsersByQuery, updateUser} from "./controllers";
import {createUserSchema, updateUserSchema} from "./schema";

const usersRoute: FastifyPluginAsync = async (fastify, opts): Promise<void> => {
  fastify.get('/', getUsersByQuery);
  fastify.post('/', {schema: createUserSchema}, createUser);
  fastify.get('/:id', getUser);
  fastify.patch('/:id', {schema: updateUserSchema}, updateUser);
  fastify.delete('/:id', deleteUser);
};

export default usersRoute;
