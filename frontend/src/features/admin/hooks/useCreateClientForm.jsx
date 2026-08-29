import { useState, useCallback } from "react";
import { clientSchema } from "../schema/client.schema";
import { useEffect } from "react";

export const EMPTY_FORM = {
  nom: "",
  prenom: "",
  email: "",
  password: "",
  nomSociete: "",
  telephone: "",
  ville: "",
  adresse: "",
};

function normalizeClient(client) {
  if (!client) return EMPTY_FORM;

  return {
    nom: client.nom ?? "",
    prenom: client.prenom ?? "",
    email: client.email ?? "",
    password: "",
    nomSociete: client.nomSociete ?? "",
    telephone: client.telephone ?? "",
    ville: client.ville ?? "",
    adresse: client.adresse ?? "",
  };
}


/**
 * Handles form state, field changes, and zod-based validation
 * for the client creation form.
 */
export default function useCreateClientForm(initialValues = EMPTY_FORM) {
  const [form, setForm] = useState(normalizeClient(initialValues));
  const [errors, setErrors] = useState({});

  useEffect(() => {
      setForm(normalizeClient(initialValues));
      setErrors({});
  }, [initialValues]);

  // Generic change handler: pass to onChange or bind per-field with handleChange("nom")
  const handleChange = useCallback(
      (field) => (eventOrValue) => {
        const value =
          eventOrValue?.target !== undefined
            ? eventOrValue.target.value
            : eventOrValue;

        setForm((prev) => ({
          ...prev,
          [field]: value,
        }));

        setErrors((prev) => {
          if (!prev[field]) return prev;

          const next = { ...prev };
          delete next[field];

          return next;
        });
      },
      []
    );

  const setField = useCallback((field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  }, []);

  const resetForm = useCallback(() => {
    setForm(initialValues);
    setErrors({});
  }, [initialValues]);

  // Validates the whole form; returns the parsed data on success, or null on failure
  const validate = useCallback((schema) => {
    const result = schema.safeParse(form);

    if (!result.success) {
      const fieldErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0];
        if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return null;
    }

    setErrors({});
    return result.data;
  }, [form]);

  // Validates a single field on blur, without touching the others
  const validateField = useCallback(
    (field) => {
      const result = clientSchema.safeParse(form);
      if (result.success) {
        setErrors((prev) => {
          if (!prev[field]) return prev;
          const next = { ...prev };
          delete next[field];
          return next;
        });
        return;
      }
      const issue = result.error.issues.find((i) => i.path[0] === field);
      setErrors((prev) => ({ ...prev, [field]: issue?.message }));
    },
    [form],
  );

  return {
    form,
    errors,
    handleChange,
    setField,
    resetForm,
    validate,
    validateField,
    isValid: Object.keys(errors).length === 0,
  };
}
