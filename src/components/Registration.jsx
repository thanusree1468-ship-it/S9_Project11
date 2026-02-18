import React, { useState } from 'react';

const Registration = () => {

  const [status, setStatus] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Username validation (minimum 8 characters)
  const validateUsername = (value) => {
    if (value.length >= 8) {
      setStatus(false);
    } else {
      setStatus(true);
    }
  };

  const btnSubmitClick = () => {
    if (password !== confirmPassword) {
      alert("❌ReCheck Password!");
      return;
    }

    alert("✅ Registration Successful!");
  };

  const btnResetClick = () => {
    setUsername("");
    setPassword("");
    setConfirmPassword("");
    setStatus(true);
    alert("Form Reset Successfully");
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Registration</h2>

        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => {
            const val = e.target.value;
            setUsername(val);
            validateUsername(val);
          }}
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="Confirm password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter email"
        />

        <div className="btn-group">
          <button disabled={status} onClick={btnSubmitClick}>
            Submit
          </button>
          <button className="reset" onClick={btnResetClick}>
            Reset
          </button>
        </div>

        <p className="status">
          {username && (status ? "❌ Username must be 8+ characters" : "✅ Username valid")}
        </p>
      </div>
    </div>
  );
};

export default Registration;