const yup = require("yup");

const productFields = {
  name: yup.string().trim().min(2).max(150),
  category: yup.string().trim().max(100).nullable(),
  subCategory: yup.string().trim().max(100).nullable(),
  description: yup.string().trim().max(5000).nullable(),
  images: yup.array().of(yup.string().trim().required()),
  flavor: yup.string().trim().max(100).nullable(),
  sku: yup.string().trim().max(100).nullable(),
  price: yup.number().typeError("Price must be a number").moreThan(0),
  stock: yup
    .number()
    .typeError("Stock must be an integer")
    .integer("Stock must be an integer")
    .min(0),
  weight: yup.string().trim().max(50),
  isAvailable: yup.boolean(),
};

exports.ProductCreateSchema = yup.object({
  ...productFields,
  name: productFields.name.required("Name is required"),
  price: productFields.price.required("Price is required"),
  images: productFields.images.default([]),
  stock: productFields.stock.default(0),
  weight: productFields.weight.default("1kg"),
  isAvailable: productFields.isAvailable.default(true),
});

exports.ProductUpdateSchema = yup
  .object(productFields)
  .test(
    "has-update",
    "At least one product field is required",
    (value) => value && Object.keys(value).length > 0
  );

exports.ProductIdParamSchema = yup.object({
  id: yup
    .string()
    .uuid("Product ID must be a valid UUID")
    .required("Product ID is required"),
});

exports.DeleteProductImageSchema = yup.object({
  id: yup
    .string()
    .uuid("Product ID must be a valid UUID")
    .required("Product ID is required"),
  index: yup
    .number()
    .typeError("Image index must be a number")
    .integer("Image index must be an integer")
    .min(0, "Image index cannot be negative")
    .required("Image index is required"),
});
