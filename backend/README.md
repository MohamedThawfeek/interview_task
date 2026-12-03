# SuDu AI Production Order Dashboard

This project is a manufacturing ERP dashboard for managing production work orders. A production order records what must be manufactured, the required quantity, schedule, priority, assigned operator, progress, and status history.

## Roles

| Capability | Admin | Manager | Operator |
| --- | --- | --- | --- |
| Log in and view dashboard | Yes | Yes | Yes |
| View all production orders | Yes | Yes | No |
| View assigned production orders | Yes | Yes | Yes |
| Create and edit production orders | Yes | Yes | No |
| Update assigned-order status/progress | Yes | Yes | Yes |
| Create users and manage roles | Yes | No | No |

Public registration creates an `OPERATOR`. An `ADMIN` creates managers/admins through the protected user endpoint.

## API

Authentication routes are mounted at `/api/auth`:

- `POST /register`
- `POST /login`
- `POST /logout`
- `GET /me`
- `GET /users` — admin
- `POST /users` — admin
- `PATCH /users/:id/role` — admin
- `PATCH /users/:id/status` — admin

Production-order routes are mounted at `/api/production-orders`:

- `GET /dashboard`
- `GET /`
- `POST /` — admin or manager
- `GET /:id`
- `PUT /:id` — admin or manager
- `PATCH /:id/status` — admin, manager, or assigned operator

All protected endpoints authenticate through the HTTP-only `accessToken` cookie. Browser requests must include credentials.

## Local setup

From `backend/`:

```bash
npm install
npm run prisma:validate
npm run prisma:generate
```

Configure these additional variables for the initial administrator:

```env
ADMIN_NAME="System Administrator"
ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="replace-with-a-strong-password"
```

After migrating the database, create or promote the initial admin:

```bash
npm run seed:admin
```

Start the API:

```bash
npm run dev
```

## Database migration warning

The repository previously used an e-commerce order schema. The new production-order schema intentionally removes products, coupons, payments, delivery orders, and employee-delivery assignments. Back up any database that contains required data before creating or applying the migration. For an interview task, using a fresh PostgreSQL database is recommended.

```bash
npm run prisma:migrate -- --name production-order-dashboard
```

## Example production order

```json
{
  "orderNumber": "PO-2026-0001",
  "productCode": "FG-100",
  "productName": "Finished Widget",
  "description": "Manufacture the December batch",
  "quantity": 500,
  "unit": "pcs",
  "priority": "HIGH",
  "plannedStartDate": "2026-12-05T09:00:00.000Z",
  "dueDate": "2026-12-15T17:00:00.000Z",
  "assignedToId": "550e8400-e29b-41d4-a716-446655440000",
  "notes": "Run quality inspection after the first 50 units"
}
```
