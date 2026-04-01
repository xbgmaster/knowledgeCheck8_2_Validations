import React, { useState } from "react";

function UsernameForm() {
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");

  function handleChange(e) {
    const value = e.target.value;
    setUsername(value);

    if (value.length < 4) setError("Minimum 4 characters");
    else if (value.includes(" ")) setError("No spaces allowed");
    else setError("");
  }

  return (
    <form>
      <h2>Username</h2>

      <input value={username} onChange={handleChange} placeholder="Username" />

      {error && <p>{error}</p>}

      <button disabled={!!error}>Submit</button>
    </form>
  );
}

export default UsernameForm;