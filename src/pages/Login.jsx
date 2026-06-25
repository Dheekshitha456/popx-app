import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleLogin = () => {
    setEmailError("");
    setPasswordError("");

    let isValid = true;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      setEmailError("Please enter email address");
      isValid = false;
    } else if (!emailPattern.test(email)) {
      setEmailError("Enter a valid email address");
      isValid = false;
    }

    if (!password.trim()) {
      setPasswordError("Please enter password");
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters");
      isValid = false;
    }

    if (!isValid) return;

    navigate("/profile", {
      state: {
        fullName: "User",
        email,
      },
    });
  };

  const labelStyle = {
    color: "#6C25FF",
    fontSize: "14px",
    fontWeight: "600",
    marginBottom: "5px",
    display: "block",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    border: "1px solid #d9d9d9",
    borderRadius: "6px",
    marginBottom: "5px",
  };

  const errorStyle = {
    color: "red",
    fontSize: "13px",
    marginBottom: "12px",
  };

  return (
    <div className="mobile-container">
      <h1 style={{ marginTop: "20px" }}>
        Signin to your <br />
        PopX account
      </h1>

      <p
        style={{
          color: "#7b7b7b",
          marginBottom: "30px",
        }}
      >
        Lorem ipsum dolor sit amet,
        <br />
        consectetur adipiscing elit,
      </p>

      <label style={labelStyle}>Email Address</label>
      <input
        type="email"
        placeholder="Enter email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={inputStyle}
      />

      {emailError && (
        <p style={errorStyle}>{emailError}</p>
      )}

      <label style={labelStyle}>Password</label>
      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={inputStyle}
      />

      {passwordError && (
        <p style={errorStyle}>{passwordError}</p>
      )}

      <button
        onClick={handleLogin}
        style={{
          width: "100%",
          padding: "12px",
          backgroundColor:
            email && password ? "#6C25FF" : "#CBCBCB",
          color: "white",
          border: "none",
          borderRadius: "6px",
          fontWeight: "600",
          cursor: "pointer",
          marginTop: "10px",
        }}
      >
        Login
      </button>
    </div>
  );
}

export default Login;