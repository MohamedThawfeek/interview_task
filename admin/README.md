# Order Dashboard Admin

React admin dashboard for managing users, roles, orders, and the logged-in
user's profile.

## Run the app

```bash
npm install
npm run dev
```

Use `npm run lint` to check the code and `npm run build` to create a production
build.

## Project structure

```text
src/
├── App.jsx                       # All page routes
├── components/
│   ├── common/                   # Dashboard layout and protected routes
│   └── properties/
│       ├── form/                 # Shared fields, buttons, and form layouts
│       └── table/                # Shared data table and list-page header
├── hooks/
│   ├── use-form.js               # Common Formik configuration
│   └── use-paginated-table.js    # Loading, errors, retry, and pagination
├── pages/
│   ├── auth/                     # Login and profile
│   ├── users/                    # User list and add/edit form
│   ├── roles/                    # Role list and add/edit form
│   └── product/                  # Order list and add/edit form
├── service/axios.js              # API client
└── utils/get-api-error.js        # User-friendly API error messages
```

## Simple data flow

1. `App.jsx` chooses the page for the current URL.
2. A list page calls `usePaginatedTable` and passes its result to `DataTable`.
3. An add/edit page calls `useForm`, validates with Yup, and sends data through
   `ApiRequest`.
4. The same form handles add and edit. An `id` in the URL means edit mode.

Shared UI belongs in `components`. Page-specific API and form logic stays in
its page file. This keeps each page small without hiding its main behavior.
