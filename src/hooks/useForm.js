import { useState } from "react";

export default function useForm(initialState, onSubmit) {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const errs = {};
    if (!values.title) errs.title = "Title is required";
    if (!values.status) errs.status = "Status is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) onSubmit(values);
  };

  return { values, errors, handleChange, handleSubmit, setValues };
}
