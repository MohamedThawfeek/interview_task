import { FiCheck, FiShield, FiX } from "react-icons/fi";
import { useSelector } from "react-redux";
import DataTable from "../../components/properties/table/data-table";
import TablePageHeader from "../../components/properties/table/table-page-header";
import TableRowActions from "../../components/properties/table/table-row-actions";
import useRoles from "../../hooks/roles/roles";

const Permission = ({ allowed, label }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold ${
      allowed ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-400"
    }`}
  >
    {allowed ? (
      <FiCheck className="size-3.5" aria-hidden="true" />
    ) : (
      <FiX className="size-3.5" aria-hidden="true" />
    )}
    {label}
  </span>
);

const getRoleColumns = ({ canDelete, canEdit, deletingId, onDelete }) => [
  {
    key: "name",
    header: "Role name",
    render: (role) => (
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-indigo-50 text-indigo-700">
          <FiShield className="size-5" aria-hidden="true" />
        </span>
        <span className="font-semibold text-slate-900">{role.name}</span>
      </div>
    ),
  },
  {
    key: "permissions",
    header: "Permissions",
    headerClassName: "hidden md:table-cell",
    cellClassName: "hidden md:table-cell",
    render: (role) => (
      <div className="flex flex-wrap gap-2">
        <Permission allowed={role.create_action} label="Create" />
        <Permission allowed={role.edit_action} label="Edit" />
        <Permission allowed={role.view_action} label="View" />
        <Permission allowed={role.delete_action} label="Delete" />
      </div>
    ),
  },
  {
    key: "status",
    header: "Status",
    headerClassName: "hidden sm:table-cell",
    cellClassName: "hidden sm:table-cell",
    render: (role) => (
      <span
        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
          role.isActive
            ? "bg-emerald-50 text-emerald-700"
            : "bg-slate-100 text-slate-500"
        }`}
      >
        {role.isActive ? "Active" : "Inactive"}
      </span>
    ),
  },
  {
    key: "actions",
    header: "Actions",
    render: (role) => (
      <TableRowActions
        canDelete={canDelete}
        deleteLabel={`Delete ${role.name}`}
        deleting={deletingId === role.id}
        editLabel={`Edit ${role.name}`}
        editTo={`/roles/${role.id}/edit`}
        canEdit={canEdit}
        onDelete={() => onDelete(role)}
      />
    ),
  },
];

const Roles = () => {
  const table = useRoles();
  const { user_details } = useSelector((state) => state.auth);
  const canDelete = user_details?.role?.delete_action;
  const canEdit = user_details?.role?.edit_action;
  const canAdd = user_details?.role?.create_action;

  const columns = getRoleColumns({
    canDelete: Boolean(canDelete),
    canEdit: Boolean(canEdit),
    deletingId: table.deletingId,
    onDelete: table.deleteRole,
  });

  return (
    <section className="flex h-full min-h-0 flex-col overflow-hidden">
      <TablePageHeader
        addLabel="Add role"
        addTo="/roles/add"
        description="Review role permissions and availability."
        eyebrow="Access control"
        title="Roles"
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
        title="Roles"
      />
    </section>
  );
};

export default Roles;
