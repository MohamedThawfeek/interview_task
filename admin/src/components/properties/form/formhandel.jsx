import { useFormik } from "formik";

const Formhandel = ({ initialValue, schema, submitFunction }) => {
  const {
    handleBlur,
    handleChange,
    values,
    handleSubmit,
    touched,
    isSubmitting,
    errors,
    setFieldValue,
    setValues,
    resetForm,
  } = useFormik({
    initialValues: initialValue,
    validationSchema: schema,
    onSubmit: submitFunction,
    // Edit forms load their initial values from the API after the first render.
    enableReinitialize: true,
  });

  return {
    handleBlur,
    handleChange,
    values,
    handleSubmit,
    touched,
    isSubmitting,
    errors,
    setFieldValue,
    setValues,
    resetForm,
  };
};

export default Formhandel;
