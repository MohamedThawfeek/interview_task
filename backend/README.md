# SuDu AI Order Dashboard API

Backend API for the SuDu AI production order dashboard. It provides secure
cookie-based authentication, role-based access control, user and role
management, production-order workflows, and dashboard analytics.

## Live application

- Admin: <https://interview-task-nine-mocha.vercel.app/>
- API: <https://interview-task-6j33.onrender.com/>
- Production API base: <https://interview-task-6j33.onrender.com/v1/api>
- Health check: <https://interview-task-6j33.onrender.com/health>

The deployed admin uses Vercel's `/api` rewrite as a same-origin proxy to the
Render API. This allows the browser to send the HTTP-only authentication cookie
without relying on third-party cookies.

## Technology

- Node.js and Express 5
- PostgreSQL
- Prisma ORM with the PostgreSQL driver adapter
- JSON Web Tokens stored in an HTTP-only cookie
- Yup request validation
- bcrypt password hashing
- Helmet, CORS, compression, and rate limiting
- Supabase Realtime support in the admin client

## Main features

- Secure login and logout
- Role-based create, view, edit, and delete permissions
- Paginated user, role, and production-order tables
- User profile and password management
- Production-order status, priority, assignment, quantity, and value tracking
- Dashboard summaries, breakdowns, trends, and recent orders
- Consistent JSON validation and error responses

## Project structure

```text
backend/
├── server.js                   # HTTP server entry point
├── src/
│   ├── app.js                  # Express configuration and middleware
│   ├── controller/             # Request validation and HTTP responses
│   ├── handler/                # Business and database logic
│   ├── middleware/             # Authentication and permission checks
│   ├── prisma/
│   │   ├── schema.prisma       # Database models and enums
│   │   ├── prisma.config.ts    # Prisma CLI configuration
│   │   └── migrations/         # Database migrations
│   ├── router/                 # API route definitions
│   └── utils/validation/       # Yup validation schemas
└── package.json
```

## Environment variables

Create `backend/.env`:

```env
PORT=5001
NODE_ENV=development

JWT_SECRET=replace-with-a-long-random-secret
FRONTEND_URL=http://localhost:5173

# Runtime database connection, normally a pooled PostgreSQL URL.
DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE

# Direct/session database connection used by Prisma migrations.
DIRECT_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE
```

The repository also contains a Supabase client module. If that module is used
by future backend features, configure:

```env
SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
```

Do not commit real credentials or secrets.

## Local setup

```bash
cd backend
npm install
npm run prisma:validate
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run dev
```

The API defaults to port `5000` when `PORT` is not provided. With the example
configuration it runs at `http://localhost:5001` and the API base is:

```text
http://localhost:5001/v1/api
```

A fresh database requires an initial role and user before protected user and
role management routes can be used.

### Secure-cookie note

The login handler issues an HTTP-only `accessToken` cookie with `Secure` and
`SameSite=None`. Browsers only store a Secure cookie over HTTPS. Use HTTPS for a
browser-based local authentication test, or use an API client that exposes the
response cookie behavior clearly.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the API with Nodemon |
| `npm start` | Start the API with Node |
| `npm run prisma:validate` | Validate the Prisma schema |
| `npm run prisma:generate` | Generate the Prisma client |
| `npm run prisma:migrate -- --name <name>` | Create and apply a development migration |

For production migrations, use:

```bash
npx prisma migrate deploy --config=src/prisma/prisma.config.ts
```

## Authentication and authorization

Successful login creates a signed JWT containing the user ID and role ID. The
token expires after one day and is stored in the `accessToken` cookie.

Protected requests must include that cookie. Browser clients must enable
credentials; the admin Axios client uses `withCredentials: true`.

Roles are data-driven. Each active role contains four permission flags:

| Action | Role field |
| --- | --- |
| Create | `create_action` |
| View | `view_action` |
| Edit | `edit_action` |
| Delete | `delete_action` |

The backend checks permissions independently of the admin interface. Hiding or
disabling a button in the UI is not treated as authorization.

## API conventions

All application endpoints are mounted under:

```text
/v1/api
```

Paginated list endpoints accept:

```text
?page=1&limit=10
```

A successful paginated response includes `data`, `currentPage`, `totalPages`,
`totalCount`, and `limit`.

Typical success response:

```json
{
  "success": true,
  "responseCode": 200,
  "message": "Request completed successfully",
  "data": {}
}
```

Validation errors use HTTP `400`. Authentication failures use `401`, permission
failures use `403`, and missing records use `404` where supported.

## Endpoints

### Service endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | API information |
| `GET` | `/health` | Health status and timestamp |

### User and authentication

Base path: `/v1/api/user`

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/login` | Public | Authenticate and set the access cookie |
| `GET` | `/logout` | Authenticated | Clear the access cookie |
| `GET` | `/auth-check` | Authenticated | Verify the current session |
| `GET` | `/user-details` | View | Get the current user |
| `GET` | `/details/:id` | View | Get a user by ID |
| `GET` | `/all-users` | View | Get paginated users |
| `GET` | `/user-list` | View | Get active users for selectors |
| `POST` | `/register` | Create | Create a user |
| `PUT` | `/update` | Edit | Update the current user with full user fields |
| `PUT` | `/update/:id` | Edit | Update a user by ID |
| `PUT` | `/update-current-user` | Authenticated | Update the current user's name and phone |
| `PUT` | `/update-password` | Edit | Update the current user's password |
| `DELETE` | `/delete/:id` | Delete | Delete a user by ID |

Login request:

```json
{
  "email": "admin@example.com",
  "password": "strong-password"
}
```

Create-user request:

```json
{
  "name": "Arun Kumar",
  "email": "arun@example.com",
  "password": "strong-password",
  "phone": "9876543210",
  "roleId": "550e8400-e29b-41d4-a716-446655440000"
}
```

### Roles

Base path: `/v1/api/role`

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/roles` | View | Get paginated roles |
| `GET` | `/role-list` | View | Get active roles for selectors |
| `GET` | `/details/:id` | View | Get a role by ID |
| `POST` | `/create` | Create | Create a role |
| `PUT` | `/update` | Edit | Update a role; body includes `id` |
| `DELETE` | `/delete/:id` | Delete | Delete a role by ID |

Create-role request:

```json
{
  "name": "Manager",
  "create_action": true,
  "edit_action": true,
  "view_action": true,
  "delete_action": false,
  "isActive": true
}
```

### Production orders

The backend router uses `/product` for production-order endpoints.

Base path: `/v1/api/product`

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/products` | View | Get paginated production orders |
| `GET` | `/details/:id` | View | Get a production order by ID |
| `POST` | `/create` | Create | Create a production order |
| `PUT` | `/update` | Edit | Update an order; body includes `id` |
| `DELETE` | `/delete/:id` | Delete | Delete an order by ID |

Create-order request:

```json
{
  "productName": "Finished Widget",
  "description": "Manufacture the December batch",
  "quantity": 500,
  "completedQuantity": 0,
  "start_date": "2026-12-05T09:00:00.000Z",
  "end_date": "2026-12-15T17:00:00.000Z",
  "priority": "HIGH",
  "status": "PLANNED",
  "unit": "PCS",
  "unitPrice": 25.5,
  "assign_userId": "550e8400-e29b-41d4-a716-446655440000"
}
```

`orderNumber`, `totalAmount`, creator, and updater fields are generated by the
backend.

Supported priorities:

```text
LOW, MEDIUM, HIGH, URGENT
```

Supported statuses:

```text
DRAFT, PLANNED, IN_PROGRESS, ON_HOLD, COMPLETED, CANCELLED
```

Supported units:

```text
PCS, KG, G, TON, LITER, ML, METER, CM, MM, SQM, CBM, SET, PAIR, BOX,
CARTON, ROLL, BUNDLE, SHEET, DOZEN, BOTTLE
```

### Dashboard

Base path: `/v1/api/dashboard`

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/summary` | View | Summary metrics, status and priority breakdowns, six-month trend, and recent orders |

## Request examples

Login and save the cookie:

```bash
API_URL="https://interview-task-6j33.onrender.com/v1/api"

curl -i \
  -c cookies.txt \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"strong-password"}' \
  "$API_URL/user/login"
```

Use the saved cookie for a protected request:

```bash
curl -i \
  -b cookies.txt \
  "$API_URL/product/products?page=1&limit=10"
```

## Deployment

### Render backend

Recommended settings:

```text
Root directory: backend
Build command: npm install && npm run prisma:generate
Start command: npm start
```

Configure the production environment variables described above, with:

```env
NODE_ENV=production
FRONTEND_URL=https://interview-task-nine-mocha.vercel.app
```

Apply pending migrations before or during a controlled deployment:

```bash
npx prisma migrate deploy --config=src/prisma/prisma.config.ts
```

### Vercel frontend proxy

The admin production environment uses:

```env
VITE_APP_API_BASE_URL=/api
```

`admin/vercel.json` forwards `/api/*` to the Render `/v1/api/*` endpoints. Keep
that rewrite in place; using the Render URL directly from the Vercel site makes
the authentication cookie cross-site and may cause browsers to block it.

## Security notes

- Passwords are hashed with bcrypt.
- JWTs are stored in an HTTP-only cookie rather than browser storage.
- CORS allows the configured `FRONTEND_URL` and credentials.
- Helmet supplies common security headers.
- The API is limited to 100 requests per IP per minute.
- Protected routes validate both authentication and role permissions.
- Database relationships restrict deletion when related records still depend on
  a user or role.

## License

ISC
