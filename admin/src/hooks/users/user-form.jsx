import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import * as Yup from "yup";
import ApiRequest from "../../service/axios";
import getApiError from "../../utils/get-api-error";
import Formhandel from "../../components/properties/form/formhandel";

const userFields = {
  name: Yup.string().trim().min(2).max(120).required("Name is required"),
  email: Yup.string()
    .trim()
    .email("Enter a valid email")
    .required("Email is required"),
  phone: Yup.string().trim().required("Phone is required"),
  roleId: Yup.string().required("Role is required"),
};

const createSchema = Yup.object({
  ...userFields,
  password: Yup.string()
    .min(8, "Use at least 8 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
});

const editSchema = Yup.object(userFields);

const emptyValues = {
  name: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  roleId: "",
};

const useUserForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);
  const [roles, setRoles] = useState([]);
  const [loadingRoles, setLoadingRoles] = useState(true);
  const [loadingUser, setLoadingUser] = useState(isEditing);
  const [initialValues, setInitialValues] = useState(emptyValues);
  const [saving, setSaving] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const loadRoles = async () => {
      try {
        const response = await ApiRequest.get("/role/role-list", {
          signal: controller.signal,
        });

        if (response.success) {
          setRoles(response.data);
        }
      } catch (error) {
        if (error.code !== "ERR_CANCELED") {
          toast.error(getApiError(error, "Unable to load roles"));
        }
      } finally {
        if (!controller.signal.aborted) setLoadingRoles(false);
      }
    };

    loadRoles();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!isEditing) return;
    const controller = new AbortController();

    const loadUser = async () => {
      try {
        const response = await ApiRequest.get(`/user/details/${id}`, {
          signal: controller.signal,
        });

        if (!response.success) throw new Error(response.message);

        setInitialValues({
          ...emptyValues,
          name: response.data.name,
          email: response.data.email,
          phone: response.data.phone,
          roleId: response.data.role?.id || "",
        });
      } catch (error) {
        if (error.code !== "ERR_CANCELED") {
          toast.error(getApiError(error, "Unable to load user"));
        }
      } finally {
        if (!controller.signal.aborted) setLoadingUser(false);
      }
    };

    loadUser();
    return () => controller.abort();
  }, [id, isEditing]);

  const saveUser = async (values) => {
    try {
      setSaving(true);
      const payload = {
        name: values.name.trim(),
        email: values.email.trim().toLowerCase(),
        phone: values.phone.trim(),
        roleId: values.roleId,
      };
      const response = isEditing
        ? await ApiRequest.put(`/user/update/${id}`, payload)
        : await ApiRequest.post("/user/register", {
            ...payload,
            password: values.password,
          });

      if (!response.success) throw new Error(response.message);

      toast.success(
        response.message ||
          (isEditing
            ? "User updated successfully"
            : "User created successfully"),
      );
      navigate("/users");
    } catch (error) {
      const fallback = isEditing
        ? "Unable to update user"
        : "Unable to create user";
      toast.error(getApiError(error, fallback));
    } finally {
      setSaving(false);
    }
  };

  const form = Formhandel({
    initialValue: initialValues,
    schema: isEditing ? editSchema : createSchema,
    submitFunction: saveUser,
  });

  return {
    form,
    isEditing,
    roles,
    loadingRoles,
    loadingUser,
    saving,
    showPassword,
    togglePassword: () => setShowPassword((visible) => !visible),
    pageTitle: isEditing ? "Edit user" : "Add user",
    pageDescription: isEditing
      ? "Update account details and assigned role."
      : "Create an account and assign its access role.",
    submitLabel: isEditing ? "Save changes" : "Create user",
  };
};

export default useUserForm;
