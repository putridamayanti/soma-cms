export const createPostSchema = {
    body: {
        type: 'object',
        required: ['title', 'content', 'author_id', 'status'],
        properties: {
            title: { type: 'string' },
            content: { type: 'string' },
            author_id: { type: 'string' },
            status: { type: 'string' },
        }
    }
}
