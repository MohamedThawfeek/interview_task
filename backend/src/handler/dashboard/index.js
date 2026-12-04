const { Prisma } = require("../../prisma/prisma");

const ORDER_STATUSES = [
  "DRAFT",
  "PLANNED",
  "IN_PROGRESS",
  "ON_HOLD",
  "COMPLETED",
  "CANCELLED",
];

const PRIORITIES = ["LOW", "MEDIUM", "HIGH", "URGENT"];

const createMonthlyTrend = (orders, startDate) => {
  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(
      startDate.getFullYear(),
      startDate.getMonth() + index,
      1,
    );

    return {
      key: `${date.getFullYear()}-${date.getMonth()}`,
      label: date.toLocaleString("en-US", { month: "short" }),
      orders: 0,
      value: 0,
    };
  });

  const monthMap = new Map(months.map((month) => [month.key, month]));

  orders.forEach((order) => {
    const createdAt = new Date(order.createdAt);
    const key = `${createdAt.getFullYear()}-${createdAt.getMonth()}`;
    const month = monthMap.get(key);

    if (month) {
      month.orders += 1;
      month.value += Number(order.totalAmount || 0);
    }
  });

  return months.map(({ key, ...month }) => ({
    ...month,
    value: Number(month.value.toFixed(2)),
  }));
};

exports.getDashboardSummary = async () => {
  try {
    const now = new Date();
    const trendStart = new Date(now.getFullYear(), now.getMonth() - 5, 1);

    const [
      totalOrders,
      inProgressOrders,
      completedOrders,
      overdueOrders,
      amountSummary,
      statusGroups,
      priorityGroups,
      trendOrders,
      recentOrders,
    ] = await Promise.all([
      Prisma.productionOrder.count(),
      Prisma.productionOrder.count({ where: { status: "IN_PROGRESS" } }),
      Prisma.productionOrder.count({ where: { status: "COMPLETED" } }),
      Prisma.productionOrder.count({
        where: {
          end_date: { lt: now },
          status: { notIn: ["COMPLETED", "CANCELLED"] },
        },
      }),
      Prisma.productionOrder.aggregate({ _sum: { totalAmount: true } }),
      Prisma.productionOrder.groupBy({
        by: ["status"],
        _count: { _all: true },
      }),
      Prisma.productionOrder.groupBy({
        by: ["priority"],
        _count: { _all: true },
      }),
      Prisma.productionOrder.findMany({
        where: { createdAt: { gte: trendStart } },
        select: { createdAt: true, totalAmount: true },
      }),
      Prisma.productionOrder.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          orderNumber: true,
          productName: true,
          status: true,
          priority: true,
          end_date: true,
          totalAmount: true,
          assign_user: { select: { name: true } },
        },
      }),
    ]);

    const statusCount = Object.fromEntries(
      statusGroups.map((item) => [item.status, item._count._all]),
    );
    const priorityCount = Object.fromEntries(
      priorityGroups.map((item) => [item.priority, item._count._all]),
    );

    return {
      success: true,
      responseCode: 200,
      message: "Dashboard data fetched successfully",
      data: {
        summary: {
          totalOrders,
          inProgressOrders,
          completedOrders,
          overdueOrders,
          totalValue: Number(amountSummary._sum.totalAmount || 0),
          completionRate:
            totalOrders === 0
              ? 0
              : Number(((completedOrders / totalOrders) * 100).toFixed(1)),
        },
        statusBreakdown: ORDER_STATUSES.map((status) => ({
          status,
          count: statusCount[status] || 0,
        })),
        priorityBreakdown: PRIORITIES.map((priority) => ({
          priority,
          count: priorityCount[priority] || 0,
        })),
        monthlyTrend: createMonthlyTrend(trendOrders, trendStart),
        recentOrders,
      },
    };
  } catch (error) {
    console.error("Dashboard summary error:", error);

    return {
      success: false,
      responseCode: 500,
      message: "Unable to load dashboard data",
    };
  }
};
