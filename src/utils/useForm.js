import { useRef, useState } from "react";
import { validateForm } from "./validators";

// Validates on submit, then re-checks each field as it is corrected.
const useForm = (initialValues, rules) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  const field = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (event) => {
      const next = { ...values, [name]: event.target.value };
      setValues(next);
      if (errors[name]) {
        setErrors({ ...errors, [name]: validateForm(next, rules)[name] });
      }
    },
  });

  const handleSubmit = (onValid) => (event) => {
    event.preventDefault();
    const found = validateForm(values, rules);
    setErrors(found);
    const [firstInvalid] = Object.keys(found);
    if (firstInvalid) formRef.current?.elements[firstInvalid]?.focus();
    else onValid(values);
  };

  return { formRef, values, setValues, setErrors, field, handleSubmit };
};

export default useForm;
