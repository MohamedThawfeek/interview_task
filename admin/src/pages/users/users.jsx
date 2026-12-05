import { useSelector } from "react-redux";
import DataTable from "../../components/properties/table/data-table";
import TablePageHeader from "../../components/properties/table/table-page-header";
import TableRowActions from "../../components/properties/table/table-row-actions";
import useUsers from "../../hooks/users/users";

const formatDate = (value) =>
  value
    ? new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }).format(new Date(value))
    : "—";

const getUserColumns = (deleteAction, editAction, deletingId, onDelete) => [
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
            <p className="mt-0.5 text-xs text-slate-400">{user.employee_id}</p>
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
      <TableRowActions
        canDelete={deleteAction}
        deleteLabel={`Delete ${user.name}`}
        deleting={deletingId === user.id}
        editLabel={`Edit ${user.name}`}
        editTo={`/users/${user.id}/edit`}
        canEdit={editAction}
        onDelete={() => onDelete(user)}
      />
    ),
  },
];

const Users = () => {
  const { user_details } = useSelector((state) => state.auth);
  const table = useUsers();
  const canDelete = user_details?.role?.delete_action;
  const canEdit = user_details?.role?.edit_action;
  const canAdd = user_details?.role?.create_action;
  const columns = getUserColumns(
    canDelete,
    canEdit,
    table.deletingId,
    table.deleteUser,
  );

  return (
    <section className="flex h-full min-h-0 flex-col overflow-hidden">
      <TablePageHeader
        addLabel="Add user"
        addTo="/users/add"
        description="View your team members, roles, and account status."
        eyebrow="Team management"
        title="Users"
        show={canAdd}
      />

      <DataTable
        columns={columns}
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
