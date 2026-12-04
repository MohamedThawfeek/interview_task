import { useState } from "react";
import ApiRequest from "../../service/axios";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import * as Yup from "yup";
import Formhandel from "../../components/properties/form/formhandel";
import { setUserDetails } from "../../redux/slice/auth";

const initialValue = {
  email: "",
  password: "",
};

const loginSchema = Yup.object({
  email: Yup.string()
    .trim()
    .email("Enter a valid email address")
    .required("Email address is required"),
  password: Yup.string().required("Password is required"),
});

const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState(false);
  const [loader, setLoader] = useState(false);

  const onSubmit = async (values) => {
    const credentials = {
      email: values.email.trim().toLowerCase(),
      password: values.password,
    };

    try {
      setLoader(true);
      const { success, message } = await ApiRequest.post(
        `user/login`,
        credentials,
      );

      if (success) {
        try {
          const { success, data } = await ApiRequest.get(`user/user-details`);

          if (success) {
            dispatch(setUserDetails(data));
            navigate("/");
            toast.success(message);
          }
        } catch (error) {
          toast.error(error.response?.data?.message);
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message);
    } finally {
      setLoader(false);
    }
  };

  const {
    errors,
    handleChange,
    handleSubmit,
    values,
    setFieldValue,
    resetForm,
  } = Formhandel({
    initialValue,
    schema: loginSchema,
    submitFunction: onSubmit,
  });

  const validationCheck = () => {
    setValidationError(true);

    setTimeout(() => {
      setValidationError(false);
    }, 3000);
  };

  return {
    errors,
    handleChange,
    handleSubmit,
    values,
    setFieldValue,
    resetForm,
    showPassword,
    togglePassword: () => setShowPassword((visible) => !visible),
    validationCheck,
    validationError,
    loader,
  };
};

export default useAuth;
