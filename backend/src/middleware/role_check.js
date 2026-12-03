const { Prisma } = require("../prisma/prisma");

const permissionFields = {
  create: "create_action",
  edit: "edit_action",
  view: "view_action",
  delete: "delete_action",
};

exports.authorizeAccess = (action) => {
  return async (req, res, next) => {
    try {
      const permissionField = permissionFields[action];

      if (!permissionField) {
        return res.status(500).json({
          success: false,
          message: "Invalid permission configuration",
        });
      }

      if (!req.roleId) {
        return res.status(401).json({
          success: false,
          message: "Authentication role is missing",
        });
      }

      const role = await Prisma.role.findUnique({
        where: {
          id: req.roleId,
        },
        select: {
          isActive: true,
          create_action: true,
          edit_action: true,
          view_action: true,
          delete_action: true,
        },
      });

      if (!role || !role.isActive) {
        return res.status(403).json({
          success: false,
          message: "Role is inactive or unavailable",
        });
      }

      if (!role[permissionField]) {
        return res.status(403).json({
          success: false,
          message: `Required ${action} permission denied`,
        });
      }

      return next();
    } catch (error) {
      console.error("Role authorization error:", error);
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  };
};
