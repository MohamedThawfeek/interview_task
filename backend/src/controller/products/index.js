const yup = require("yup");

const {
  create,
  list,
  detailsProduct,
  update,
  delete: deleteProduct,
  deleteProductImage,
} = require("../../handler/products");

const {
  ProductCreateSchema,
  ProductUpdateSchema,
  ProductIdParamSchema,
  DeleteProductImageSchema,
} = require("../../utils/validation/product");

exports.ProductCreate = async function (req, res) {
  try {
    await ProductCreateSchema.validate(req.body, { abortEarly: false });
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
    return res.status(500).json({ message: "Internal server error" });
  }
};

exports.Products = async function (req, res) {
  try {
    const response = await list(req);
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
    await ProductIdParamSchema.validate(req.params, { abortEarly: false });
    await ProductUpdateSchema.validate(req.body, { abortEarly: false });
    req.body.product_id = req.params.id;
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

exports.ProductDelete = async function (req, res) {
  try {
    await ProductIdParamSchema.validate(req.params, { abortEarly: false });
    req.body.id = req.params.id;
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

exports.ProductImageDelete = async function (req, res) {
  try {
    req.body = await DeleteProductImageSchema.validate(req.body, {
      abortEarly: false,
    });
    const response = await deleteProductImage(req);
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
