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

exports.getRole = async (req, res) => {
  try {
    const data = await Prisma.role.findUnique({
      where: { id: req.params.id },
      select: {
        id: true,
        name: true,
        create_action: true,
        edit_action: true,
        view_action: true,
        delete_action: true,
        isActive: true,
      },
    });

    return data
      ? {
          success: true,
          responseCode: 200,
          message: "Role fetched successfully",
          data,
        }
      : {
          success: false,
          responseCode: 404,
          message: "Role not found",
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
  const { id } = req.params;
  try {
    const check = await Prisma.user.findUnique({
      where: {
        roleId: id,
      },
    });

    if (!check) {
      return {
        success: false,
        responseCode: 404,
        message: "Role not found",
      };
    }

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

exports.roleList = async (req, res) => {
  try {
    const data = await Prisma.role.findMany({
      where: {
        isActive: true,
      },
      orderBy: {
        name: "asc",
      },
      select: {
        id: true,
        name: true,
      },
    });
    return {
      success: true,
      responseCode: 200,
      message: "Role list fetched successfully",
      data,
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
