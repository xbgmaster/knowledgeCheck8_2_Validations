import React, { useState } from "react";

export default function RegisterForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!form.name) newErrors.name = "Name required";

    if (!form.email) newErrors.email = "Email required";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
      newErrors.email = "Invalid email";

    if (!form.password) newErrors.password = "Password required";
    else if (form.password.length < 6)
      newErrors.password = "Minimum 6 characters";

    if (form.confirm !== form.password)
      newErrors.confirm = "Passwords must match";

    return newErrors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors(validate());
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>

      <input name="name" onChange={handleChange} placeholder="Name" />
      {errors.name && <p>{errors.name}</p>}

      <input name="email" onChange={handleChange} placeholder="Email" />
      {errors.email && <p>{errors.email}</p>}

      <input name="password" type="password" onChange={handleChange} placeholder="Password" />
      {errors.password && <p>{errors.password}</p>}

      <input name="confirm" type="password" onChange={handleChange} placeholder="Confirm Password" />
      {errors.confirm && <p>{errors.confirm}</p>}

      <button type="submit" disabled={Object.keys(errors).length > 0}>
        Register
      </button>
    </form>
  );
}