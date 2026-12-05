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
    const { id, unitPrice, quantity, completedQuantity, ...changes } = req.body;
    const currentOrder = await Prisma.productionOrder.findUnique({
      where: { id },
      select: { unitPrice: true, quantity: true },
    });

    if (!currentOrder) {
      return {
        success: false,
        responseCode: 404,
        message: "Order not found",
      };
    }

    const nextUnitPrice =
      unitPrice === undefined
        ? Number(currentOrder.unitPrice)
        : Number(unitPrice);
    const nextQuantity =
      quantity === undefined ? Number(currentOrder.quantity) : Number(quantity);

    await Prisma.productionOrder.update({
      where: {
        id,
      },
      data: {
        ...changes,
        ...(unitPrice !== undefined && { unitPrice: nextUnitPrice }),
        ...(quantity !== undefined && { quantity: nextQuantity }),
        ...(completedQuantity !== undefined && {
          completedQuantity: Number(completedQuantity),
        }),
        updated_userId: req.id,
        ...((unitPrice !== undefined || quantity !== undefined) && {
          totalAmount: nextUnitPrice * nextQuantity,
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
    const check = await Prisma.productionOrder.findUnique({
      where: {
        id,
      },
    });

    if (!check) {
      return {
        success: false,
        responseCode: 404,
        message: "Order not found",
      };
    }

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
        unitPrice: true,
        totalAmount: true,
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
