const yup = require("yup");

const {
  createRole,
  getRole,
  getRoles,
  updateRole,
  deleteRole,
  roleList,
} = require("../../handler/role");

const {
  RoleCreateSchema,
  RoleUpdateSchema,
  RoleDeleteSchema,
} = require("../../utils/validation/role");

exports.RoleCreate = async function (req, res) {
  try {
    await RoleCreateSchema.validate(req.body, { abortEarly: false });
    const response = await createRole(req);
    return res.status(response.responseCode).send(response);
  } catch (err) {
    if (err instanceof yup.ValidationError) {
      const errorMessages = err.inner.reduce((acc, currentError) => {
        acc[currentError.path] = currentError.message;
        return acc;
      }, {});
      return res.status(400).json({ message: errorMessages });
    }
    return res.status(500).json({ message: "Internal server error" });
  }
};

exports.Roles = async function (req, res) {
  try {
    const response = await getRoles(req);
    return res.status(response.responseCode).send(response);
  } catch (err) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

exports.RoleDetails = async function (req, res) {
  try {
    await RoleDeleteSchema.validate(req.params, { abortEarly: false });
    const response = await getRole(req);
    return res.status(response.responseCode).send(response);
  } catch (err) {
    if (err instanceof yup.ValidationError) {
      return res.status(400).json({ message: err.errors[0] });
    }
    return res.status(500).json({ message: "Internal server error" });
  }
};

exports.RoleUpdate = async function (req, res) {
  try {
    await RoleUpdateSchema.validate(req.body, { abortEarly: false });
    const response = await updateRole(req);
    return res.status(response.responseCode).send(response);
  } catch (err) {
    if (err instanceof yup.ValidationError) {
      const errorMessages = err.inner.reduce((acc, currentError) => {
        acc[currentError.path] = currentError.message;
        return acc;
      }, {});
      return res.status(400).json({ message: errorMessages });
    }
    return res.status(500).json({ message: "Internal server error" });
  }
};

exports.RoleDelete = async function (req, res) {
  try {
    await RoleDeleteSchema.validate(req.params, { abortEarly: false });
    const response = await deleteRole(req);
    return res.status(response.responseCode).send(response);
  } catch (err) {
    if (err instanceof yup.ValidationError) {
      const errorMessages = err.inner.reduce((acc, currentError) => {
        acc[currentError.path] = currentError.message;
        return acc;
      }, {});
      return res.status(400).json({ message: errorMessages });
    }
    return res.status(500).json({ message: "Internal server error" });
  }
};

exports.RoleList = async function (req, res) {
  try {
    const response = await roleList(req);
    return res.status(response.responseCode).send(response);
  } catch (err) {
    return res.status(500).json({ message: "Internal server error" });
  }
};
