const yup = require("yup");

const priorities = ["LOW", "MEDIUM", "HIGH", "URGENT"];
const statuses = [
  "DRAFT",
  "PLANNED",
  "IN_PROGRESS",
  "ON_HOLD",
  "COMPLETED",
  "CANCELLED",
];
const units = [
  "PCS",
  "KG",
  "G",
  "TON",
  "LITER",
  "ML",
  "METER",
  "CM",
  "MM",
  "SQM",
  "CBM",
  "SET",
  "PAIR",
  "BOX",
  "CARTON",
  "ROLL",
  "BUNDLE",
  "SHEET",
  "DOZEN",
  "BOTTLE",
];

const productFields = {
  productName: yup.string().trim().min(2).max(150),
  description: yup.string().trim().max(5000).nullable(),
  quantity: yup
    .number()
    .typeError("Quantity must be a number")
    .integer("Quantity must be an integer")
    .moreThan(0, "Quantity must be greater than 0"),
  start_date: yup.date().typeError("Start date must be a valid date"),
  end_date: yup
    .date()
    .typeError("End date must be a valid date")
    .test(
      "end-date-after-start-date",
      "End date must be after or equal to the start date",
      function (endDate) {
        const { start_date: startDate } = this.parent;

        if (!startDate || !endDate) return true;

        return endDate >= startDate;
      },
    ),
  priority: yup
    .string()
    .oneOf(priorities, `Priority must be one of: ${priorities.join(", ")}`),
  status: yup
    .string()
    .oneOf(statuses, `Status must be one of: ${statuses.join(", ")}`),
  unit: yup.string().oneOf(units, `Unit must be one of: ${units.join(", ")}`),
  unitPrice: yup
    .number()
    .typeError("Price must be a number")
    .moreThan(0, "Price must be greater than 0"),
  assign_userId: yup.string().uuid("Assign user ID must be a valid UUID"),
};

exports.ProductCreateSchema = yup.object({
  ...productFields,
  productName: productFields.productName.required("Product name is required"),
  quantity: productFields.quantity.required("Quantity is required"),
  start_date: productFields.start_date.required("Start date is required"),
  end_date: productFields.end_date.required("End date is required"),
  priority: productFields.priority.required("Priority is required"),
  status: productFields.status.required("Status is required"),
  unit: productFields.unit.required("Unit is required"),
  unitPrice: productFields.unitPrice.required("unitPrice is required"),
  assign_userId: productFields.assign_userId.required(
    "Assign user ID is required",
  ),
});

exports.ProductUpdateSchema = yup
  .object({
    ...productFields,
    id: yup.string().required("Product ID is required"),
  })
  .test(
    "has-update",
    "At least one product field is required",
    (value) => value && Object.keys(value).some((key) => key !== "id"),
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
