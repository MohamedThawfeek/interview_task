import { useFormik } from "formik";

// Small wrapper used by every form in the admin app.
const useForm = ({ initialValues, validationSchema, onSubmit }) =>
  useFormik({
    initialValues,
    validationSchema,
    onSubmit,
    enableReinitialize: true,
  });

export default useForm;
