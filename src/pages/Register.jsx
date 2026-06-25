
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [company, setCompany] = useState("");

  const [nameError, setNameError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleSubmit = () => {
    setNameError("");
    setPhoneError("");
    setEmailError("");
    setPasswordError("");

    let isValid = true;

    if (!fullName.trim()) {
      setNameError("Please enter your full name");
      isValid = false;
    }

    if (!phone.trim()) {
      setPhoneError("Please enter phone number");
      isValid = false;
    } else if (!/^\d{10}$/.test(phone)) {
      setPhoneError("Phone number must be 10 digits");
      isValid = false;
    }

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
        fullName,
        email,
      },
    });
  };

  const labelStyle = {
    color: "#6C25FF",
    fontWeight: "600",
    fontSize: "14px",
    marginBottom: "5px",
    display: "block",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    border: "1px solid #ccc",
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
      <h2 style={{ marginTop: "20px" }}>
        Create your <br /> PopX account
      </h2>

      <div style={{ marginTop: "20px" }}>
        <label style={labelStyle}>Full Name*</label>
        <input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          style={inputStyle}
        />
        {nameError && <p style={errorStyle}>{nameError}</p>}

        <label style={labelStyle}>Phone Number*</label>
        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={inputStyle}
        />
        {phoneError && <p style={errorStyle}>{phoneError}</p>}

        <label style={labelStyle}>Email Address*</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />
        {emailError && <p style={errorStyle}>{emailError}</p>}

        <label style={labelStyle}>Password*</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />
        {passwordError && <p style={errorStyle}>{passwordError}</p>}

        <label style={labelStyle}>Company Name</label>
        <input
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          style={{ ...inputStyle, marginBottom: "20px" }}
        />

        <p>
          Are you an Agency?<span style={{ color: "red" }}>*</span>
        </p>

        <div style={{ marginBottom: "30px" }}>
          <input type="radio" name="agency" /> Yes
          <input
            type="radio"
            name="agency"
            style={{ marginLeft: "20px" }}
          />{" "}
          No
        </div>

        <button
          onClick={handleSubmit}
          style={{
            width: "100%",
            padding: "12px",
            background: "#6C25FF",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export default Register;