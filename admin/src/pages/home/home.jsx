import {
  FiActivity,
  FiAlertTriangle,
  FiCheckCircle,
  FiDollarSign,
  FiPackage,
  FiRefreshCw,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import {
  PriorityChart,
  ProductionTrendChart,
  StatusDonutChart,
} from "../../components/properties/dashboard/dashboard-charts";
import StatCard from "../../components/properties/dashboard/stat-card";
import useHome from "../../hooks/home/home";

const formatNumber = (value) =>
  Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const formatLabel = (value) =>
  value
    .toLowerCase()
    .split("_")
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");

const formatDate = (value) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));

const statusClasses = {
  DRAFT: "bg-slate-100 text-slate-600",
  PLANNED: "bg-indigo-50 text-indigo-700",
  IN_PROGRESS: "bg-blue-50 text-blue-700",
  ON_HOLD: "bg-amber-50 text-amber-700",
  COMPLETED: "bg-emerald-50 text-emerald-700",
  CANCELLED: "bg-rose-50 text-rose-700",
};

const DashboardLoader = () => (
  <div className="animate-pulse space-y-5">
    <div className="h-24 rounded-2xl bg-slate-200" />
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
      {Array.from({ length: 5 }).map((_, index) => (
        <div className="h-32 rounded-2xl bg-white" key={index} />
      ))}
    </div>
    <div className="grid gap-5 xl:grid-cols-2">
      <div className="h-96 rounded-2xl bg-white" />
      <div className="h-96 rounded-2xl bg-white" />
    </div>
  </div>
);

const Home = () => {
  const { dashboard, loading, error, refresh } = useHome();

  if (loading) return <DashboardLoader />;

  if (error || !dashboard) {
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <FiAlertTriangle className="mx-auto size-9 text-amber-500" />
          <h1 className="mt-4 text-xl font-bold text-slate-950">
            Unable to load dashboard
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">{error}</p>
          <button
            className="mx-auto mt-5 flex h-10 items-center gap-2 rounded-xl bg-slate-950 px-4 text-sm font-semibold text-white"
            onClick={refresh}
            type="button"
          >
            <FiRefreshCw className="size-4" />
            Try again
          </button>
        </div>
      </div>
    );
  }

  const { summary, monthlyTrend, statusBreakdown, priorityBreakdown, recentOrders } =
    dashboard;

  return (
    <section className="pb-4">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">
            Production overview
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
            Dashboard
          </h1>
          <p className="mt-2 text-base text-slate-500">
            Monitor orders, workload, value, and delivery performance.
          </p>
        </div>
        <button
          className="flex h-11 w-fit items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          onClick={refresh}
          type="button"
        >
          <FiRefreshCw className="size-4" aria-hidden="true" />
          Refresh data
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard
          color="bg-teal-50 text-teal-700"
          detail="All production orders"
          icon={FiPackage}
          label="Total orders"
          value={summary.totalOrders}
        />
        <StatCard
          color="bg-blue-50 text-blue-700"
          detail="Currently being produced"
          icon={FiActivity}
          label="In progress"
          value={summary.inProgressOrders}
        />
        <StatCard
          color="bg-emerald-50 text-emerald-700"
          detail={`${summary.completionRate}% completion rate`}
          icon={FiCheckCircle}
          label="Completed"
          value={summary.completedOrders}
        />
        <StatCard
          color="bg-amber-50 text-amber-700"
          detail="Past delivery date"
          icon={FiAlertTriangle}
          label="Overdue"
          value={summary.overdueOrders}
        />
        <StatCard
          color="bg-indigo-50 text-indigo-700"
          detail="Value across all orders"
          icon={FiDollarSign}
          label="Total value"
          value={formatNumber(summary.totalValue)}
        />
      </div>

      <div className="mt-5 grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(320px,1fr)]">
        <ProductionTrendChart data={monthlyTrend} />
        <StatusDonutChart data={statusBreakdown} />
      </div>

      <div className="mt-5 grid min-w-0 gap-5 xl:grid-cols-[minmax(320px,0.8fr)_minmax(0,1.7fr)]">
        <PriorityChart data={priorityBreakdown} />

        <article className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 p-5">
            <div>
              <h2 className="text-lg font-bold text-slate-950">
                Recent orders
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Latest production orders added to the workspace.
              </p>
            </div>
            <Link
              className="shrink-0 text-sm font-semibold text-teal-700 hover:text-teal-900"
              to="/order"
            >
              View all
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <p className="px-5 py-16 text-center text-sm text-slate-400">
              No orders are available yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-left">
                <thead className="bg-slate-50 text-sm text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Order</th>
                    <th className="px-5 py-3 font-semibold">Assigned to</th>
                    <th className="px-5 py-3 font-semibold">Due date</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 text-right font-semibold">Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentOrders.map((order) => (
                    <tr className="text-sm text-slate-600" key={order.id}>
                      <td className="px-5 py-4">
                        <Link
                          className="font-semibold text-slate-900 hover:text-teal-700"
                          to={`/order/${order.id}/edit`}
                        >
                          {order.productName}
                        </Link>
                        <p className="mt-1 text-xs text-slate-400">
                          {order.orderNumber}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        {order.assign_user?.name || "Unassigned"}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        {formatDate(order.end_date)}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                            statusClasses[order.status] || statusClasses.DRAFT
                          }`}
                        >
                          {formatLabel(order.status)}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-right font-semibold text-slate-900">
                        {formatNumber(order.totalAmount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </article>
      </div>
    </section>
  );
};

export default Home;
