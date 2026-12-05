const { Prisma } = require("../../prisma/prisma");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

exports.create = async (req, res) => {
  const { name, email, password, phone, roleId } = req.body;

  try {
    const checkRoleExists = await Prisma.role.findUnique({
      where: {
        id: roleId,
        isActive: true,
      },
    });

    if (!checkRoleExists) {
      return {
        success: false,
        responseCode: 404,
        message: "Role not found",
      };
    }

    const employeeCount = await Prisma.user.count();

    const employee_id = `EMP${String(employeeCount + 1).padStart(3, "0")}`;

    await Prisma.user.create({
      data: {
        name,
        email,
        password: bcrypt.hashSync(password, 10),
        phone,
        roleId: roleId,
        employee_id,
      },
    });

    return {
      success: true,
      responseCode: 201,
      message: "User created successfully",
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

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const data = await Prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (!data) {
      return {
        success: false,
        responseCode: 404,
        message: "User not found",
      };
    }

    if (!bcrypt.compareSync(password, data.password)) {
      return {
        success: false,
        responseCode: 401,
        message: "Invalid password",
      };
    }

    const token = jwt.sign(
      {
        id: data.id,
        roleId: data.roleId,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    res.cookie("accessToken", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 24 * 60 * 60 * 1000,
      path: "/",
    });

    return {
      success: true,
      responseCode: 200,
      message: "User logged in successfully",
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

exports.logout = async (req, res) => {
  try {
    res.clearCookie("accessToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      path: "/",
    });

    return {
      success: true,
      responseCode: 200,
      message: "User logged out successfully",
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

exports.userDetails = async (req, res) => {
  const id = req.params?.id || req.id;
  try {
    const data = await Prisma.user.findUnique({
      where: {
        id: id,
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: {
          select: {
            id: true,
            name: true,
            create_action: true,
            edit_action: true,
            view_action: true,
            delete_action: true,
          },
        },
        employee_id: true,
        isActive: true,
        createdAt: true,
      },
    });

    if (!data) {
      return {
        success: false,
        responseCode: 404,
        message: "User not found",
      };
    }

    return {
      success: true,
      responseCode: 200,
      message: "User details fetched successfully",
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

exports.users = async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const skip = (Number(page) - 1) * Number(limit);

  try {
    const [totalCount, data] = await Promise.all([
      Prisma.user.count(),
      Prisma.user.findMany({
        relationLoadStrategy: "join",
        skip,
        take: Number(limit),
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
          role: {
            select: {
              id: true,
              name: true,
            },
          },
          employee_id: true,
          isActive: true,
          createdAt: true,
        },
        orderBy: {
          createdAt: "asc",
        },
      }),
    ]);

    return {
      success: true,
      responseCode: 200,
      message: "Users fetched successfully",
      data,
      currentPage: Number(page),
      totalPages: Math.ceil(totalCount / Number(limit)),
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

exports.update = async (req, res) => {
  const id = req.params?.id || req.id;
  const { name, email, phone, roleId } = req.body;

  try {
    await Prisma.user.update({
      where: {
        id,
      },
      data: {
        name,
        email,
        phone,
        roleId,
      },
    });

    return {
      success: true,
      responseCode: 200,
      message: "User updated successfully",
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

exports.updatePassword = async (req, res) => {
  const { id } = req;
  const { password } = req.body;

  try {
    await Prisma.user.update({
      where: {
        id,
      },
      data: {
        password: bcrypt.hashSync(password, 10),
      },
    });

    return {
      success: true,
      responseCode: 200,
      message: "Password updated successfully",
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

exports.deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    const check = await Prisma.user.findUnique({
      where: {
        id,
      },
    });

    if (!check) {
      return {
        success: false,
        responseCode: 404,
        message: "User not found",
      };
    }

    await Prisma.user.delete({
      where: {
        id,
      },
    });

    return {
      success: true,
      responseCode: 200,
      message: "User deleted successfully",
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

exports.authentication = async (req, res) => {
  try {
    return {
      success: true,
      responseCode: 200,
      message: "User authenticated successfully",
      data: {
        isAuthenticated: true,
      },
    };
  } catch (error) {
    return {
      success: false,
      responseCode: 500,
      message: "Internal server error",
      data: {
        isAuthenticated: false,
      },
    };
  }
};

exports.userList = async (req, res) => {
  try {
    const data = await Prisma.user.findMany({
      where: {
        isActive: true,
      },
      orderBy: {
        employee_id: "asc",
      },
      select: {
        id: true,
        name: true,
        employee_id: true,
        role: {
          select: {
            name: true,
          },
        },
      },
    });
    return {
      success: true,
      responseCode: 200,
      message: "User list fetched successfully",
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

exports.updateCurrentUser = async (req, res) => {
  const id = req.id;
  const { name, phone } = req.body;

  try {
    await Prisma.user.update({
      where: {
        id,
      },
      data: {
        name,
        phone,
      },
    });

    return {
      success: true,
      responseCode: 200,
      message: "User updated successfully",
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
