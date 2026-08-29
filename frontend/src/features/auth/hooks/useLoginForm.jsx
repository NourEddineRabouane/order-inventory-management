import { useState } from "react";
import { loginSchema } from "../schemas/login.schema";

export default function useLoginForm() {
  const [details, setDetails] = useState({ email: null, password: null });
  const [errors, setErrors] = useState(null);
  const [loading, setLoading] = useState(false);

  const updateEmail = (email) => {
    setDetails({ ...details, email });
  };

  const updatePassword = (passwd) => {
    setDetails({ ...details, password: passwd });
  };

  const validateFields = () => validate();

  // validate fields
  const validate = () => {
    const result = loginSchema.safeParse(details);

    if (!result.success) {
      const fieldErrors = {};
      result.error.issues.forEach((err) => {
        fieldErrors[err.path[0]] = err.message;
      });

      setErrors(fieldErrors);
      return false;
    }

    setErrors({});
    return true;
  };

  // when submitting the form
  const handleSubmitForm = (onSubmit) => {
    return (e) => {
      setLoading(true);
      e.preventDefault();

      let isValide = validate();

      if (isValide) onSubmit(details);
      else setLoading(false);
    };
  };

  return {
    errors,
    loading,
    setLoading,
    updateEmail,
    updatePassword,
    handleSubmitForm,
    validateFields,
  };
}
