const { Prisma } = require("../../prisma/prisma");

exports.createProduct = async (req, res) => {
  const { id } = req;
  const {
    productName,
    description,
    quantity,
    start_date,
    end_date,
    priority,
    status,
    unit,
    unitPrice,
    assign_userId,
    completedQuantity,
  } = req.body;

  try {
    const getOrderCount = await Prisma.productionOrder.count();
    const orderNumber = `ORD-${String(getOrderCount + 1).padStart(3, "0")}`;
    const price = Number(unitPrice) * Number(quantity);

    await Prisma.productionOrder.create({
      data: {
        orderNumber,
        productName,
        description,
        quantity,
        start_date,
        end_date,
        priority,
        status,
        unit,
        unitPrice: Number(unitPrice),
        totalAmount: Number(price),
        created_userId: id,
        updated_userId: id,
        assign_userId,
        completedQuantity: Number(completedQuantity) || 0,
      },
    });

    return {
      success: true,
      responseCode: 201,
      message: "Product created successfully",
    };
  } catch (error) {
    return {
      success: false,
      responseCode: 500,
      message: "Internal server error",
      data: error,
    };
  }
};

exports.getAllProduct = async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const skip = (Number(page) - 1) * Number(limit);

  try {
    const [totalCount, orders] = await Promise.all([
      Prisma.productionOrder.count(),
      Prisma.productionOrder.findMany({
        relationLoadStrategy: "join",
        skip,
        take: Number(limit),
        orderBy: { createdAt: "asc" },
        select: {
          id: true,
          orderNumber: true,
          productName: true,
          description: true,
          quantity: true,
          completedQuantity: true,
          start_date: true,
          end_date: true,
          priority: true,
          status: true,
          unit: true,
          unitPrice: true,
          totalAmount: true,
          assign_user: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      }),
    ]);

    return {
      success: true,
      responseCode: 200,
      message: "Orders fetched successfully",
      data: orders,
      currentPage: Number(page),
      totalPages: Math.ceil(Number(totalCount) / Number(limit)),
      totalCount,
      limit: Number(limit),
    };
  } catch (error) {
    return {
      success: false,
      responseCode: 500,
      message: "Internal server error",
    };
  }
};

exports.updateProduct = async (req, res) => {
  try {
    await Prisma.productionOrder.update({
      where: {
        id: req.body.id,
      },
      data: {
        ...req.body,
        updated_userId: req.id,
        ...((req.body.unitPrice || req.body.quantity) && {
          totalAmount: Number(req.body.unitPrice) * Number(req.body.quantity),
        }),
      },
    });
    return {
      success: true,
      responseCode: 200,
      message: "Order updated successfully",
    };
  } catch (error) {
    return {
      success: false,
      responseCode: 500,
      message: "Internal server error",
      data: error,
    };
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    await Prisma.productionOrder.delete({
      where: {
        id,
      },
    });
    return {
      success: true,
      responseCode: 200,
      message: "Product deleted successfully",
    };
  } catch (error) {
    return {
      success: false,
      responseCode: 500,
      message: "Internal server error",
      data: error,
    };
  }
};

exports.detailsProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Prisma.productionOrder.findUnique({
      where: {
        id,
      },
      select: {
        id: true,
        orderNumber: true,
        productName: true,
        description: true,
        quantity: true,
        completedQuantity: true,
        start_date: true,
        end_date: true,
        priority: true,
        status: true,
        unit: true,
        assign_user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
    return {
      success: true,
      responseCode: 200,
      message: "Product fetched successfully",
      data: product,
    };
  } catch (error) {
    return {
      success: false,
      responseCode: 500,
      message: "Internal server error",
      data: error,
    };
  }
};
