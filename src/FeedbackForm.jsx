import React, { useState } from "react";

function FeedbackForm() {
  const [form, setForm] = useState({
    feedback: "",
    agree: false,
  });

  const [errors, setErrors] = useState({});

  function validate() {
    const newErrors = {};

    if (form.feedback.length < 20)
      newErrors.feedback = "Minimum 20 characters";

    if (!form.agree)
      newErrors.agree = "You must agree to terms";

    return newErrors;
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setErrors(validate());
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Feedback</h2>

      <textarea
        name="feedback"
        value={form.feedback}
        onChange={handleChange}
        placeholder="Enter feedback"
      />
      {errors.feedback && <p>{errors.feedback}</p>}

      <label>
        <input
          type="checkbox"
          name="agree"
          checked={form.agree}
          onChange={handleChange}
        />
        I agree to terms
      </label>
      {errors.agree && <p>{errors.agree}</p>}

      <button type="submit" disabled={Object.keys(errors).length > 0}>
        Submit
      </button>
    </form>
  );
}

export default FeedbackForm;