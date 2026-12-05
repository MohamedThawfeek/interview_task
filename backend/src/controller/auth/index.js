const yup = require("yup");

const {
  create,
  login,
  logout,
  update,
  updatePassword,
  userDetails,
  users,
  deleteUser,
  authentication,
  userList,
  updateCurrentUser,
} = require("../../handler/auth");

const {
  LoginSchema,
  UserRegisterSchema,
  UpdateUserSchema,
  UpdatePasswordSchema,
  UserIdParamSchema,
  UpdateCurrentUserSchema,
} = require("../../utils/validation/user");

exports.UserRegister = async function (req, res) {
  try {
    await UserRegisterSchema.validate(req.body, { abortEarly: false });
    const response = await create(req);
    return res.status(response.responseCode).send(response);
  } catch (err) {
    if (err instanceof yup.ValidationError) {
      const errorMessages = err.inner.reduce((acc, currentError) => {
        acc[currentError.path] = currentError.message;
        return acc;
      }, {});
      return res.status(400).json({ message: errorMessages });
    }
    // Optionally handle other errors
    return res.status(500).json({ message: "Internal server error" });
  }
};

exports.UserLogin = async function (req, res) {
  try {
    await LoginSchema.validate(req.body, { abortEarly: false });
    const response = await login(req, res);
    return res.status(response.responseCode).send(response);
  } catch (err) {
    if (err instanceof yup.ValidationError) {
      const errorMessages = err.inner.reduce((acc, currentError) => {
        acc[currentError.path] = currentError.message;
        return acc;
      }, {});
      return res.status(400).json({ message: errorMessages });
    }
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

exports.UserLogout = async function (req, res) {
  try {
    const response = await logout(req, res);
    return res.status(response.responseCode).send(response);
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

exports.UserDetails = async function (req, res) {
  try {
    if (req.params.id) {
      await UserIdParamSchema.validate(req.params, { abortEarly: false });
    }
    const response = await userDetails(req);
    return res.status(response.responseCode).send(response);
  } catch (err) {
    if (err instanceof yup.ValidationError) {
      return res.status(400).json({ message: err.errors[0] });
    }
    return res.status(500).json({ message: "Internal server error" });
  }
};

exports.Users = async function (req, res) {
  try {
    const response = await users(req);
    return res.status(response.responseCode).send(response);
  } catch (err) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

exports.UserUpdate = async function (req, res) {
  try {
    if (req.params.id) {
      await UserIdParamSchema.validate(req.params, { abortEarly: false });
    }
    await UpdateUserSchema.validate(req.body, { abortEarly: false });
    const response = await update(req);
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

exports.CurrentUserUpdate = async function (req, res) {
  try {
    await UpdateCurrentUserSchema.validate(req.body, { abortEarly: false });
    const response = await updateCurrentUser(req);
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

exports.UserPasswordUpdate = async function (req, res) {
  try {
    await UpdatePasswordSchema.validate(req.body, { abortEarly: false });
    const response = await updatePassword(req);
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

exports.UserDelete = async function (req, res) {
  try {
    await UserIdParamSchema.validate(req.params, { abortEarly: false });
    const response = await deleteUser(req);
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

exports.Authentication = async function (req, res) {
  try {
    const response = await authentication(req);
    return res.status(response.responseCode).send(response);
  } catch (err) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

exports.UserList = async function (req, res) {
  try {
    const response = await userList(req);
    return res.status(response.responseCode).send(response);
  } catch (err) {
    return res.status(500).json({ message: "Internal server error" });
  }
};
