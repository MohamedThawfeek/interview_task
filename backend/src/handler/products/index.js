const { Prisma } = require("../../prisma/prisma");

exports.createProduct = async (req, res) => {
  const {
    productName,
    description,
    quantity,
    start_date,
    end_date,
    priority,
    status,
  } = req.body;

  try {
    const getOrderCount = await Prisma.productionOrder.count();
    const orderNumber = `ORD-${String(getOrderCount + 1).padStart(3, "0")}`;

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
  try {
    const orders = await Prisma.productionOrder.findMany({
      orderBy: {
        createdAt: "asc",
      },
    });

    return {
      success: true,
      responseCode: 200,
      message: "Orders fetched successfully",
      data: orders,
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

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      productName,
      description,
      quantity,
      start_date,
      end_date,
      priority,
      status,
    } = req.body;
    const updatedOrder = await Prisma.productionOrder.update({
      where: {
        id,
      },
      data: {
        productName,
        description,
        quantity,
        start_date,
        end_date,
        priority,
        status,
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
