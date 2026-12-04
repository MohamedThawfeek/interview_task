const yup = require("yup");

const {
  createProduct,
  deleteProduct,
  detailsProduct,
  getAllProduct,
  updateProduct,
} = require("../../handler/products");

const {
  ProductCreateSchema,
  ProductUpdateSchema,
  ProductIdParamSchema,
} = require("../../utils/validation/product");

exports.ProductCreate = async function (req, res) {
  try {
    await ProductCreateSchema.validate(req.body, { abortEarly: false });
    const response = await createProduct(req);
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

exports.Products = async function (req, res) {
  try {
    const response = await getAllProduct(req);
    return res.status(response.responseCode).send(response);
  } catch (err) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

exports.ProductDetails = async function (req, res) {
  try {
    await ProductIdParamSchema.validate(req.params, { abortEarly: false });
    const response = await detailsProduct(req);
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

exports.ProductUpdate = async function (req, res) {
  try {
    await ProductUpdateSchema.validate(req.body, { abortEarly: false });
    const response = await updateProduct(req);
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

exports.ProductDelete = async function (req, res) {
  try {
    await ProductIdParamSchema.validate(req.params, { abortEarly: false });
    const response = await deleteProduct(req);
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
