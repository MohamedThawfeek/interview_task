const yup = require("yup");

const roleFields = {
  name: yup.string().trim().min(2).max(100).required("Role name is required"),
  create_action: yup.boolean().required("Create permission is required"),
  edit_action: yup.boolean().required("Edit permission is required"),
  view_action: yup.boolean().required("View permission is required"),
  delete_action: yup.boolean().required("Delete permission is required"),
  isActive: yup.boolean().required("Active status is required"),
};

exports.RoleCreateSchema = yup.object(roleFields);

exports.RoleUpdateSchema = yup.object({
  id: yup.string().uuid("Role ID must be a valid UUID").required("Role ID is required"),
  ...roleFields,
});

exports.RoleDeleteSchema = yup.object({
  id: yup.string().uuid("Role ID must be a valid UUID").required("Role ID is required"),
});
