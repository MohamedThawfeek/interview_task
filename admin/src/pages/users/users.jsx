import { FiEdit2 } from "react-icons/fi";
import { Link } from "react-router-dom";
import DataTable from "../../components/properties/table/data-table";
import TablePageHeader from "../../components/properties/table/table-page-header";
import useUsers from "../../hooks/users/users";

const formatDate = (value) =>
  value
    ? new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }).format(new Date(value))
    : "—";

const userColumns = [
  {
    key: "user",
    header: "User",
    render: (user) => {
      const initials = user.name
        .split(" ")
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

      return (
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-teal-50 text-sm font-bold text-teal-700">
            {initials}
          </span>
          <div>
            <p className="font-semibold text-slate-900">{user.name}</p>
            <p className="mt-0.5 text-xs text-slate-400">
              {user.employee_id}
            </p>
          </div>
        </div>
      );
    },
  },
  {
    key: "email",
    header: "Email",
    headerClassName: "hidden lg:table-cell",
    cellClassName: "hidden lg:table-cell",
  },
  {
    key: "phone",
    header: "Phone",
    headerClassName: "hidden xl:table-cell",
    cellClassName: "hidden xl:table-cell",
  },
  {
    key: "role",
    header: "Role",
    headerClassName: "hidden sm:table-cell",
    cellClassName: "hidden sm:table-cell",
    render: (user) => (
      <span className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
        {user.role?.name || "Unassigned"}
      </span>
    ),
  },
  {
    key: "status",
    header: "Status",
    render: (user) => (
      <span
        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
          user.isActive
            ? "bg-emerald-50 text-emerald-700"
            : "bg-slate-100 text-slate-500"
        }`}
      >
        {user.isActive ? "Active" : "Inactive"}
      </span>
    ),
  },
  {
    key: "createdAt",
    header: "Joined",
    headerClassName: "hidden xl:table-cell",
    cellClassName: "hidden xl:table-cell",
    render: (user) => formatDate(user.createdAt),
  },
  {
    key: "actions",
    header: "Actions",
    render: (user) => (
      <Link
        aria-label={`Edit ${user.name}`}
        className="inline-grid size-9 place-items-center rounded-lg border border-slate-300 text-slate-500 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700"
        to={`/users/${user.id}/edit`}
      >
        <FiEdit2 className="size-4" aria-hidden="true" />
      </Link>
    ),
  },
];

const Users = () => {
  const table = useUsers();

  return (
    <section className="flex h-full min-h-0 flex-col overflow-hidden">
      <TablePageHeader
        addLabel="Add user"
        addTo="/users/add"
        description="View your team members, roles, and account status."
        eyebrow="Team management"
        title="Users"
      />

      <DataTable
        columns={userColumns}
        error={table.error}
        loading={table.loading}
        minWidth="100%"
        onRetry={table.retry}
        pagination={table.pagination}
        rows={table.rows}
        title="Users"
      />
    </section>
  );
};

export default Users;
