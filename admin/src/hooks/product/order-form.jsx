import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import * as Yup from "yup";
import ApiRequest from "../../service/axios";
import getApiError from "../../utils/get-api-error";
import useForm from "../use-form";

export const priorities = ["LOW", "MEDIUM", "HIGH", "URGENT"];
export const statuses = [
  "DRAFT",
  "PLANNED",
  "IN_PROGRESS",
  "ON_HOLD",
  "COMPLETED",
  "CANCELLED",
];
export const units = [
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

const schema = Yup.object({
  productName: Yup.string()
    .trim()
    .min(2)
    .max(150)
    .required("Product name is required"),
  description: Yup.string().trim().max(5000),
  quantity: Yup.number()
    .typeError("Quantity must be a number")
    .integer()
    .moreThan(0)
    .required("Quantity is required"),
  start_date: Yup.date()
    .typeError("Start date is required")
    .required("Start date is required"),
  end_date: Yup.date()
    .typeError("End date is required")
    .min(Yup.ref("start_date"), "End date cannot be before start date")
    .required("End date is required"),
  priority: Yup.string().oneOf(priorities).required("Priority is required"),
  status: Yup.string().oneOf(statuses).required("Status is required"),
  unit: Yup.string().oneOf(units).required("Unit is required"),
  unitPrice: Yup.number()
    .typeError("Unit price must be a number")
    .moreThan(0)
    .required("Unit price is required"),
  assign_userId: Yup.string().required("Assigned user is required"),
  completedQuantity: Yup.number()
    .typeError("Completed quantity must be a number")
    .min(0, "Completed quantity cannot be negative")
    .test(
      "not-above-quantity",
      "Completed quantity cannot exceed quantity",
      function (value) {
        return Number(value || 0) <= Number(this.parent.quantity || 0);
      },
    ),
});

const emptyValues = {
  productName: "",
  description: "",
  quantity: "",
  completedQuantity: 0,
  start_date: "",
  end_date: "",
  priority: "MEDIUM",
  status: "PLANNED",
  unit: "PCS",
  unitPrice: "",
  assign_userId: "",
};

const toDateInput = (value) =>
  value ? new Date(value).toISOString().slice(0, 10) : "";

const useOrderForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loadingOrder, setLoadingOrder] = useState(isEditing);
  const [initialValues, setInitialValues] = useState(emptyValues);

  useEffect(() => {
    const controller = new AbortController();

    const loadUsers = async () => {
      try {
        const response = await ApiRequest.get("/user/all-users", {
          params: { page: 1, limit: 100 },
          signal: controller.signal,
        });

        if (response.success) {
          setUsers(response.data.filter((user) => user.isActive));
        }
      } catch (error) {
        if (error.code !== "ERR_CANCELED") {
          toast.error(getApiError(error, "Unable to load users"));
        }
      } finally {
        if (!controller.signal.aborted) setLoadingUsers(false);
      }
    };

    loadUsers();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!isEditing) return;
    const controller = new AbortController();

    const loadOrder = async () => {
      try {
        const response = await ApiRequest.get(`/product/details/${id}`, {
          signal: controller.signal,
        });

        if (!response.success) throw new Error(response.message);

        const order = response.data;
        setInitialValues({
          productName: order.productName || "",
          description: order.description || "",
          quantity: order.quantity ?? "",
          completedQuantity: order.completedQuantity ?? 0,
          start_date: toDateInput(order.start_date),
          end_date: toDateInput(order.end_date),
          priority: order.priority || "MEDIUM",
          status: order.status || "PLANNED",
          unit: order.unit || "PCS",
          unitPrice: order.unitPrice ?? "",
          assign_userId: order.assign_user?.id || "",
        });
      } catch (error) {
        if (error.code !== "ERR_CANCELED") {
          toast.error(getApiError(error, "Unable to load order"));
        }
      } finally {
        if (!controller.signal.aborted) setLoadingOrder(false);
      }
    };

    loadOrder();
    return () => controller.abort();
  }, [id, isEditing]);

  const saveOrder = async (values, { setSubmitting }) => {
    try {
      const payload = {
        productName: values.productName.trim(),
        description: values.description.trim() || null,
        quantity: Number(values.quantity),
        start_date: new Date(
          `${values.start_date}T00:00:00.000Z`,
        ).toISOString(),
        end_date: new Date(`${values.end_date}T00:00:00.000Z`).toISOString(),
        priority: values.priority,
        status: values.status,
        unit: values.unit,
        unitPrice: Number(values.unitPrice),
        assign_userId: values.assign_userId,
        ...(isEditing && {
          id,
          completedQuantity: Number(values.completedQuantity),
        }),
      };
      const response = isEditing
        ? await ApiRequest.put("/product/update", payload)
        : await ApiRequest.post("/product/create", payload);

      if (!response.success) throw new Error(response.message);

      toast.success(
        response.message ||
          (isEditing ? "Order updated successfully" : "Order created successfully"),
      );
      navigate("/order");
    } catch (error) {
      const fallback = isEditing
        ? "Unable to update order"
        : "Unable to create order";
      toast.error(getApiError(error, fallback));
    } finally {
      setSubmitting(false);
    }
  };

  const form = useForm({
    initialValues,
    validationSchema: schema,
    onSubmit: saveOrder,
  });

  const total =
    (Number(form.values.quantity) || 0) *
    (Number(form.values.unitPrice) || 0);

  return {
    form,
    isEditing,
    users,
    loadingUsers,
    loadingOrder,
    total,
    pageTitle: isEditing ? "Edit order" : "Add order",
    pageDescription: isEditing
      ? "Update production details, progress, and assignment."
      : "Create a production order and assign it to a team member.",
    submitLabel: isEditing ? "Save changes" : "Create order",
  };
};

export default useOrderForm;
