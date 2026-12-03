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

exports.getRole = async (req, res) => {
  try {
    const role = await Prisma.role.findMany();
    return {
      success: true,
      responseCode: 200,
      message: "Role fetched successfully",
      data: role,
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
