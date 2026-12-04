import { lazy, Suspense } from "react";

const Chart = lazy(() => import("react-apexcharts"));

const ChartLoader = () => (
  <div className="grid h-72 place-items-center">
    <span className="size-9 animate-spin rounded-full border-4 border-teal-100 border-t-teal-600" />
  </div>
);

const formatLabel = (value) =>
  value
    .toLowerCase()
    .split("_")
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");

const formatCompactNumber = (value) =>
  new Intl.NumberFormat("en-IN", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(Number(value || 0));

const sharedChart = {
  fontFamily: "inherit",
  toolbar: { show: false },
  zoom: { enabled: false },
};

const sharedGrid = {
  borderColor: "#e2e8f0",
  strokeDashArray: 4,
};

const ChartCard = ({ title, description, children }) => (
  <article className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
    <div>
      <h2 className="text-lg font-bold text-slate-950">{title}</h2>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
    </div>
    <div className="mt-3 min-h-64 sm:mt-4 sm:min-h-72">{children}</div>
  </article>
);

export const ProductionTrendChart = ({ data }) => {
  const options = {
    chart: sharedChart,
    colors: ["#0f766e", "#94a3b8"],
    dataLabels: { enabled: false },
    fill: {
      type: ["solid", "gradient"],
      gradient: { opacityFrom: 0.25, opacityTo: 0.03 },
    },
    grid: { ...sharedGrid, padding: { left: 4, right: 4 } },
    legend: {
      position: "top",
      horizontalAlign: "right",
      fontSize: "12px",
      markers: { size: 5 },
    },
    stroke: { width: [0, 3], curve: "smooth" },
    tooltip: {
      shared: true,
      y: [
        { formatter: (value) => `${value} orders` },
        {
          formatter: (value) =>
            Number(value).toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            }),
        },
      ],
    },
    xaxis: {
      categories: data.map((month) => month.label),
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        rotate: 0,
        rotateAlways: false,
        hideOverlappingLabels: true,
        style: { colors: "#64748b", fontSize: "11px" },
      },
    },
    yaxis: [
      {
        title: { text: "Orders" },
        labels: {
          formatter: (value) => Math.round(value),
          style: { fontSize: "11px" },
        },
      },
      {
        opposite: true,
        title: { text: "Value" },
        labels: {
          formatter: formatCompactNumber,
          style: { fontSize: "11px" },
        },
      },
    ],
    responsive: [
      {
        breakpoint: 640,
        options: {
          chart: { height: 250 },
          grid: { padding: { left: 0, right: 0 } },
          legend: {
            position: "top",
            horizontalAlign: "center",
            fontSize: "11px",
            itemMargin: { horizontal: 5, vertical: 0 },
          },
          stroke: { width: [0, 2] },
          xaxis: {
            labels: {
              rotate: 0,
              rotateAlways: false,
              style: { fontSize: "10px" },
            },
          },
          yaxis: [
            {
              title: { text: undefined },
              labels: {
                formatter: (value) => Math.round(value),
                minWidth: 20,
                maxWidth: 24,
                style: { fontSize: "10px" },
              },
            },
            { show: false, opposite: true },
          ],
        },
      },
    ],
  };
  const series = [
    { name: "Orders", type: "column", data: data.map((month) => month.orders) },
    { name: "Order value", type: "area", data: data.map((month) => month.value) },
  ];

  return (
    <ChartCard
      description="Orders created and their value over the last six months."
      title="Production trend"
    >
      <Suspense fallback={<ChartLoader />}>
        <Chart height={290} options={options} series={series} type="line" />
      </Suspense>
    </ChartCard>
  );
};

export const StatusDonutChart = ({ data }) => {
  const options = {
    chart: sharedChart,
    colors: ["#94a3b8", "#6366f1", "#3b82f6", "#f59e0b", "#10b981", "#f43f5e"],
    dataLabels: { enabled: false },
    labels: data.map((item) => formatLabel(item.status)),
    legend: {
      position: "bottom",
      fontSize: "13px",
      itemMargin: { horizontal: 8, vertical: 4 },
    },
    plotOptions: {
      pie: {
        donut: {
          size: "70%",
          labels: {
            show: true,
            total: {
              show: true,
              label: "Total orders",
              formatter: (chart) =>
                chart.globals.seriesTotals.reduce((sum, value) => sum + value, 0),
            },
          },
        },
      },
    },
    stroke: { colors: ["#ffffff"], width: 3 },
  };

  return (
    <ChartCard
      description="Current distribution across production stages."
      title="Order status"
    >
      <Suspense fallback={<ChartLoader />}>
        <Chart
          height={290}
          options={options}
          series={data.map((item) => item.count)}
          type="donut"
        />
      </Suspense>
    </ChartCard>
  );
};

export const PriorityChart = ({ data }) => {
  const options = {
    chart: sharedChart,
    colors: ["#0f766e"],
    dataLabels: { enabled: false },
    grid: sharedGrid,
    plotOptions: {
      bar: { borderRadius: 6, horizontal: true, barHeight: "52%" },
    },
    tooltip: { y: { formatter: (value) => `${value} orders` } },
    xaxis: {
      categories: data.map((item) => formatLabel(item.priority)),
      labels: { formatter: (value) => Math.round(value) },
    },
  };

  return (
    <ChartCard
      description="Workload grouped by operational priority."
      title="Priority overview"
    >
      <Suspense fallback={<ChartLoader />}>
        <Chart
          height={290}
          options={options}
          series={[{ name: "Orders", data: data.map((item) => item.count) }]}
          type="bar"
        />
      </Suspense>
    </ChartCard>
  );
};
