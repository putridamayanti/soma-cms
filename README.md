## soma-cms

Fastify + MongoDB powered headless CMS API.

Provides REST endpoints for managing:

- **Users**
- **Posts**
- **Roles**
- **Permissions**
- **Tags**
- **Categories**

Built with [Fastify](https://fastify.dev/) and the official MongoDB Fastify plugin.

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Environment variables

Create a `.env` file in the project root (if it does not exist yet) and set at least:

```bash
MONGODB_URL=mongodb://localhost:27017/soma-cms
PORT=3000
NODE_ENV=development
```

Adjust the values according to your environment.

### 3. Run in development

```bash
npm run dev
```

By default the API listens on:

- **http://localhost:3000**

### 4. Run in production mode

Build and start the server (if you have a build step) or run directly:

```bash
npm start
```

### 5. Run tests

```bash
npm run test
```

---

## API Overview

All resources follow a similar REST pattern:

- **GET /** – list with pagination & optional search
- **POST /** – create a new resource
- **GET /:id** – fetch a single resource by id
- **PATCH /:id** – update a resource
- **DELETE /:id** – delete a resource

### Users

Base path: `/users`

- **GET `/users`** – list users with `page`, `limit`, `search` query params
- **POST `/users`** – create a user (password is hashed before storing)
- **GET `/users/:id`** – get a user by id
- **PATCH `/users/:id`** – update a user
- **DELETE `/users/:id`** – delete a user

Passwords are never returned in API responses.

### Posts

Base path: `/posts`

- **GET `/posts`** – list posts with `page`, `limit`, `search`
- **POST `/posts`** – create a post (see `src/routes/posts/schema.ts` for required fields)
- **GET `/posts/:id`** – get a post by id
- **PATCH `/posts/:id`** – update a post
- **DELETE `/posts/:id`** – delete a post

### Roles

Base path: `/roles`

- **GET `/roles`** – list roles with `page`, `limit`, `search`
- **POST `/roles`** – create a role
- **GET `/roles/:id`** – get a role by id
- **PATCH `/roles/:id`** – update a role
- **DELETE `/roles/:id`** – delete a role

### Permissions

Base path: `/permissions`

- **GET `/permissions`** – list permissions with `page`, `limit`, `search`
- **POST `/permissions`** – create a permission
- **GET `/permissions/:id`** – get a permission by id
- **PATCH `/permissions/:id`** – update a permission
- **DELETE `/permissions/:id`** – delete a permission

### Tags

Base path: `/tags`

- **GET `/tags`** – list tags with `page`, `limit`, `search`
- **POST `/tags`** – create a tag
- **GET `/tags/:id`** – get a tag by id
- **PATCH `/tags/:id`** – update a tag
- **DELETE `/tags/:id`** – delete a tag

### Categories

Base path: `/categories`

- **GET `/categories`** – list categories with `page`, `limit`, `search`
- **POST `/categories`** – create a category
- **GET `/categories/:id`** – get a category by id
- **PATCH `/categories/:id`** – update a category
- **DELETE `/categories/:id`** – delete a category

All list endpoints return a structure like:

```json
{
  "data": [
    { "_id": "...", "field": "value" }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "totalPages": 1
  }
}
```

---

## Project Structure

Key folders:

- **`src/app.ts`** – Fastify app bootstrap
- **`src/routes`** – route definitions and controllers
  - `users/`
  - `posts/`
  - `roles/`
  - `permissions/`
  - `tags/`
  - `categories/`
- **`src/plugins`** – Fastify plugins (MongoDB, env, etc.)
- **`test`** – test suite

---

## Development Notes

- MongoDB collections used: `users`, `posts`, `roles`, `permissions`, `tags`, `categories`.
- Pagination is handled via `page` and `limit` query parameters.
- Text search is implemented with case-insensitive regex on selected fields (e.g. `name`, `email`, `title`).

For more details on Fastify itself, see the official [Fastify documentation](https://fastify.dev/docs/latest/).
