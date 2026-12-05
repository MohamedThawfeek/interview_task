const yup = require("yup");

const credentials = {
  name: yup.string().trim().min(2).max(120).required("Name is required"),
  email: yup
    .string()
    .trim()
    .lowercase()
    .email("Email is invalid")
    .required("Email is required"),

  phone: yup.string().required("Phone is required"),
  roleId: yup
    .string()
    .uuid("Role ID must be a valid UUID")
    .required("Role ID is required"),
};

exports.UserRegisterSchema = yup.object({
  password: yup
    .string()
    .min(8, "Password must be at least 8 characters long")
    .required("Password is required"),
  ...credentials,
});

exports.LoginSchema = yup.object({
  email: yup
    .string()
    .trim()
    .lowercase()
    .email("Email is invalid")
    .required("Email is required"),
  password: yup.string().required("Password is required"),
});

exports.UserIdParamSchema = yup.object({
  id: yup
    .string()
    .uuid("User ID must be a valid UUID")
    .required("User ID is required"),
});

exports.UpdateUserSchema = yup.object(credentials);

exports.UpdatePasswordSchema = yup.object({
  password: yup
    .string()
    .min(8, "Password must be at least 8 characters long")
    .required("Password is required"),
});

exports.UpdateCurrentUserSchema = yup.object({
  name: yup.string().trim().min(2).max(120).required("Name is required"),
  phone: yup.string().required("Phone is required"),
});
