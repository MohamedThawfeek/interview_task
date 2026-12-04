import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import * as Yup from "yup";
import ApiRequest from "../../service/axios";
import getApiError from "../../utils/get-api-error";
import Formhandel from "../../components/properties/form/formhandel";

const schema = Yup.object({
  name: Yup.string().trim().min(2).max(100).required("Role name is required"),
  create_action: Yup.boolean().required(),
  edit_action: Yup.boolean().required(),
  view_action: Yup.boolean().required(),
  delete_action: Yup.boolean().required(),
  isActive: Yup.boolean().required(),
});

const emptyValues = {
  name: "",
  create_action: false,
  edit_action: false,
  view_action: true,
  delete_action: false,
  isActive: true,
};

const useRoleForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);
  const [initialValues, setInitialValues] = useState(emptyValues);
  const [loadingRole, setLoadingRole] = useState(isEditing);

  useEffect(() => {
    if (!isEditing) return;
    const controller = new AbortController();

    const loadRole = async () => {
      try {
        const response = await ApiRequest.get(`/role/details/${id}`, {
          signal: controller.signal,
        });

        if (!response.success) throw new Error(response.message);
        setInitialValues(response.data);
      } catch (error) {
        if (error.code !== "ERR_CANCELED") {
          toast.error(getApiError(error, "Unable to load role"));
        }
      } finally {
        if (!controller.signal.aborted) setLoadingRole(false);
      }
    };

    loadRole();
    return () => controller.abort();
  }, [id, isEditing]);

  const saveRole = async (values, { setSubmitting }) => {
    try {
      const response = isEditing
        ? await ApiRequest.put("/role/update", { ...values, id })
        : await ApiRequest.post("/role/create", values);

      if (!response.success) throw new Error(response.message);

      toast.success(
        response.message ||
          (isEditing ? "Role updated successfully" : "Role created successfully"),
      );
      navigate("/roles");
    } catch (error) {
      const fallback = isEditing
        ? "Unable to update role"
        : "Unable to create role";
      toast.error(getApiError(error, fallback));
    } finally {
      setSubmitting(false);
    }
  };

  const form = Formhandel({
    initialValue: initialValues,
    schema,
    submitFunction: saveRole,
  });

  return {
    form,
    loadingRole,
    pageTitle: isEditing ? "Edit role" : "Add role",
    pageDescription: isEditing
      ? "Update role permissions and availability."
      : "Define the role and choose what its users can do.",
    submitLabel: isEditing ? "Save changes" : "Create role",
  };
};

export default useRoleForm;
