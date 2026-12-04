exports.authorizeAccess = (action) => {
  return (req, res, next) => {
    const permissionFields = {
      create: "create_action",
      edit: "edit_action",
      view: "view_action",
      delete: "delete_action",
    };

    const role = req.user?.role;
    const permissionField = permissionFields[action];

    if (!role?.isActive) {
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

    next();
  };
};
