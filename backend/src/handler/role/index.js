const { Prisma } = require("../../prisma/prisma");

exports.createRole = async (req, res) => {
  const {
    name,
    create_action,
    edit_action,
    view_action,
    delete_action,
    isActive,
  } = req.body;

  try {
    await Prisma.role.create({
      data: {
        name,
        create_action,
        edit_action,
        view_action,
        delete_action,
        isActive,
      },
    });

    return {
      success: true,
      responseCode: 201,
      message: "Role created successfully",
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

exports.getRoles = async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const skip = (Number(page) - 1) * Number(limit);

  try {
    const [totalCount, roles] = await Promise.all([
      Prisma.role.count(),
      Prisma.role.findMany({
        skip,
        take: Number(limit),
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          name: true,
          create_action: true,
          edit_action: true,
          view_action: true,
          delete_action: true,
          isActive: true,
        },
      }),
    ]);

    return {
      success: true,
      responseCode: 200,
      message: "Roles fetched successfully",
      data: roles,
      currentPage: Number(page),
      totalPages: Math.ceil(Number(totalCount) / Number(limit)),
      totalCount: Number(totalCount),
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

exports.updateRole = async (req, res) => {
  const {
    id,
    name,
    create_action,
    edit_action,
    view_action,
    delete_action,
    isActive,
  } = req.body;
  try {
    await Prisma.role.update({
      where: { id },
      data: {
        name,
        create_action,
        edit_action,
        view_action,
        delete_action,
        isActive,
      },
    });
    return {
      success: true,
      responseCode: 200,
      message: "Role updated successfully",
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

exports.deleteRole = async (req, res) => {
  const { id } = req.body;
  try {
    await Prisma.role.delete({
      where: { id },
    });
    return {
      success: true,
      responseCode: 200,
      message: "Role deleted successfully",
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
