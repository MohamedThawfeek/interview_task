import { useSelector } from "react-redux";
import DataTable from "../../components/properties/table/data-table";
import TablePageHeader from "../../components/properties/table/table-page-header";
import TableRowActions from "../../components/properties/table/table-row-actions";
import useOrders from "../../hooks/product/product";

const formatLabel = (value) =>
  value
    ? value
        .toLowerCase()
        .split("_")
        .map((part) => part[0].toUpperCase() + part.slice(1))
        .join(" ")
    : "—";

const formatDate = (value) =>
  value
    ? new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }).format(new Date(value))
    : "—";

const priorityClasses = {
  LOW: "bg-slate-100 text-slate-600",
  MEDIUM: "bg-blue-50 text-blue-700",
  HIGH: "bg-amber-50 text-amber-700",
  URGENT: "bg-rose-50 text-rose-700",
};

const statusClasses = {
  DRAFT: "bg-slate-100 text-slate-600",
  PLANNED: "bg-indigo-50 text-indigo-700",
  IN_PROGRESS: "bg-blue-50 text-blue-700",
  ON_HOLD: "bg-amber-50 text-amber-700",
  COMPLETED: "bg-emerald-50 text-emerald-700",
  CANCELLED: "bg-rose-50 text-rose-700",
};

const getOrderColumns = ({ canDelete, canEdit, deletingId, onDelete }) => [
  {
    key: "order",
    header: "Order",
    render: (order) => (
      <div>
        <p className="font-semibold text-slate-900">{order.productName}</p>
        <p className="mt-1 text-xs font-medium text-slate-400">
          {order.orderNumber}
        </p>
      </div>
    ),
  },
  {
    key: "assigned",
    header: "Assigned to",
    headerClassName: "hidden xl:table-cell",
    cellClassName: "hidden xl:table-cell",
    render: (order) => order.assign_user?.name || "Unassigned",
  },
  {
    key: "progress",
    header: "Progress",
    headerClassName: "hidden lg:table-cell",
    cellClassName: "hidden lg:table-cell",
    render: (order) => {
      const quantity = Number(order.quantity) || 0;
      const completed = Number(order.completedQuantity) || 0;
      const percentage = quantity
        ? Math.min(Math.round((completed / quantity) * 100), 100)
        : 0;

      return (
        <div className="w-36">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-medium text-slate-600">
              {completed}/{quantity} {order.unit}
            </span>
            <span className="text-slate-400">{percentage}%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-teal-500"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      );
    },
  },
  {
    key: "timeline",
    header: "Timeline",
    headerClassName: "hidden xl:table-cell",
    cellClassName: "hidden xl:table-cell",
    render: (order) => (
      <div className="whitespace-nowrap">
        <p>{formatDate(order.start_date)}</p>
        <p className="mt-1 text-xs text-slate-400">
          to {formatDate(order.end_date)}
        </p>
      </div>
    ),
  },
  {
    key: "priority",
    header: "Priority",
    headerClassName: "hidden md:table-cell",
    cellClassName: "hidden md:table-cell",
    render: (order) => (
      <span
        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
          priorityClasses[order.priority] || priorityClasses.LOW
        }`}
      >
        {formatLabel(order.priority)}
      </span>
    ),
  },
  {
    key: "status",
    header: "Status",
    render: (order) => (
      <span
        className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
          statusClasses[order.status] || statusClasses.DRAFT
        }`}
      >
        {formatLabel(order.status)}
      </span>
    ),
  },
  {
    key: "total",
    header: "Total",
    headerClassName: "hidden lg:table-cell",
    cellClassName: "hidden font-semibold text-slate-900 lg:table-cell",
    render: (order) =>
      Number(order.totalAmount || 0).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }),
  },
  {
    key: "actions",
    header: "Actions",
    render: (order) => (
      <TableRowActions
        canDelete={canDelete}
        deleteLabel={`Delete ${order.orderNumber}`}
        deleting={deletingId === order.id}
        editLabel={`Edit ${order.orderNumber}`}
        editTo={`/order/${order.id}/edit`}
        canEdit={canEdit}
        onDelete={() => onDelete(order)}
      />
    ),
  },
];

const Orders = () => {
  const { user_details } = useSelector((state) => state.auth);
  const table = useOrders();
  const canDelete = user_details?.role?.delete_action;
  const canEdit = user_details?.role?.edit_action;
  const canAdd = user_details?.role?.create_action;

  const columns = getOrderColumns({
    canDelete: Boolean(canDelete),
    canEdit: Boolean(canEdit),
    deletingId: table.deletingId,
    onDelete: table.deleteOrder,
  });

  return (
    <section className="flex h-full min-h-0 flex-col overflow-hidden">
      <TablePageHeader
        addLabel="Add order"
        addTo="/order/add"
        description="Track production progress, priority, and delivery timelines."
        eyebrow="Production"
        title="Orders"
        show={Boolean(canAdd)}
      />

      <DataTable
        columns={columns}
        error={table.error}
        loading={table.loading}
        minWidth="100%"
        onRetry={table.retry}
        pagination={table.pagination}
        rows={table.rows}
        title="Orders"
      />
    </section>
  );
};

export default Orders;
