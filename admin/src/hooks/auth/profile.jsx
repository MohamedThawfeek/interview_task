import { useEffect, useMemo, useState } from "react";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import { setUserDetails } from "../../redux/slice/auth";
import ApiRequest from "../../service/axios";
import getApiError from "../../utils/get-api-error";
import Formhandel from "../../components/properties/form/formhandel";

const profileSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, "Name must contain at least 2 characters")
    .required("Name is required"),
  email: Yup.string()
    .trim()
    .email("Enter a valid email address")
    .required("Email address is required"),
  phone: Yup.string()
    .trim()
    .matches(/^[0-9+()\-\s]{7,20}$/, "Enter a valid phone number")
    .required("Phone number is required"),
});

const passwordSchema = Yup.object({
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
});

const useProfile = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user_details);
  const [activeTab, setActiveTab] = useState("details");
  const [loadingUser, setLoadingUser] = useState(!user);
  const [saving, setSaving] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (user) return;
    const controller = new AbortController();

    const loadUser = async () => {
      try {
        const response = await ApiRequest.get("/user/user-details", {
          signal: controller.signal,
        });

        if (!response.success) {
          throw new Error(response.message || "Unable to load profile");
        }

        dispatch(setUserDetails(response.data));
      } catch (error) {
        if (error.code !== "ERR_CANCELED") {
          toast.error(getApiError(error, "Unable to load profile"));
        }
      } finally {
        if (!controller.signal.aborted) setLoadingUser(false);
      }
    };

    loadUser();
    return () => controller.abort();
  }, [dispatch, user]);

  const initialValues = useMemo(
    () => ({
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
      employee_id: user?.employee_id || "",
      role_name: user?.role?.name || "",
    }),
    [user],
  );

  const updateProfile = async (values) => {
    const roleId = user?.role?.id;

    if (!roleId) {
      toast.error("Your role information is missing. Please sign in again.");
      return;
    }

    try {
      setSaving(true);
      const response = await ApiRequest.put("/user/update", {
        name: values.name.trim(),
        email: values.email.trim().toLowerCase(),
        phone: values.phone.trim(),
        roleId,
      });

      if (!response.success) {
        throw new Error(response.message || "Unable to update profile");
      }

      const refreshedProfile = await ApiRequest.get("/user/user-details");
      if (refreshedProfile.success) {
        dispatch(setUserDetails(refreshedProfile.data));
      }

      toast.success(response.message || "Profile updated successfully");
    } catch (error) {
      toast.error(getApiError(error, "Unable to update profile"));
    } finally {
      setSaving(false);
    }
  };

  const updatePassword = async (values, { resetForm }) => {
    try {
      setSavingPassword(true);
      const response = await ApiRequest.put("/user/update-password", {
        password: values.password,
      });

      if (!response.success) {
        throw new Error(response.message || "Unable to update password");
      }

      resetForm();
      setShowPassword(false);
      setShowConfirmPassword(false);
      toast.success(response.message || "Password updated successfully");
    } catch (error) {
      toast.error(getApiError(error, "Unable to update password"));
    } finally {
      setSavingPassword(false);
    }
  };

  const profileForm = Formhandel({
    initialValue: initialValues,
    schema: profileSchema,
    submitFunction: updateProfile,
  });

  const passwordForm = Formhandel({
    initialValue: { password: "", confirmPassword: "" },
    schema: passwordSchema,
    submitFunction: updatePassword,
  });

  return {
    activeTab,
    setActiveTab,
    loadingUser,
    saving,
    savingPassword,
    showPassword,
    showConfirmPassword,
    togglePassword: () => setShowPassword((visible) => !visible),
    toggleConfirmPassword: () =>
      setShowConfirmPassword((visible) => !visible),
    profileForm,
    passwordForm,
  };
};

export default useProfile;
