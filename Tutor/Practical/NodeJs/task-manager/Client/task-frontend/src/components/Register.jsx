
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
    address: "",
    date: ""
  });

  const [otp, setOtp] = useState("");
  const [emailVerified, setEmailVerified] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState({
    type: "",
    text: ""
  });

  // Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "email") {
      setEmailVerified(false);
      setOtpSent(false);
      setOtp("");
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Send Email OTP
  const handleSendOTP = async () => {
    setStatusMsg({ type: "", text: "" });

    if (!formData.email.trim()) {
      setStatusMsg({
        type: "danger",
        text: "Please enter your email"
      });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:3000/api/user/auth/send-email-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: formData.email
          })
        }
      );

      const data = await response.json();

      if (response.ok) {
        setOtpSent(true);
        setStatusMsg({
          type: "success",
          text: data.message
        });
      } else {
        setStatusMsg({
          type: "danger",
          text: data.message || "Unable to send OTP"
        });
      }

    } catch (error) {
      setStatusMsg({
        type: "danger",
        text: "Unable to connect to server"
      });
    } finally {
      setLoading(false);
    }
  };

  // Verify Email OTP
  const handleVerifyOTP = async () => {
    setStatusMsg({ type: "", text: "" });

    if (!/^\d{6}$/.test(otp)) {
      setStatusMsg({
        type: "danger",
        text: "Enter valid 6 digit OTP"
      });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:3000/api/user/auth/verify-email-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: formData.email,
            otp
          })
        }
      );

      const data = await response.json();

      if (response.ok) {
        setEmailVerified(true);
        setStatusMsg({
          type: "success",
          text: "Email verified successfully!"
        });
      } else {
        setStatusMsg({
          type: "danger",
          text: data.message || "OTP verification failed"
        });
      }

    } catch (error) {
      setStatusMsg({
        type: "danger",
        text: "Unable to connect to server"
      });
    } finally {
      setLoading(false);
    }
  };

  // Register
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMsg({ type: "", text: "" });

    if (!emailVerified) {
      setStatusMsg({
        type: "danger",
        text: "Please verify your email first"
      });
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setStatusMsg({
        type: "danger",
        text: "Password and Confirm Password do not match!"
      });
      return;
    }

    setLoading(true);

    const payload = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      phoneNumber: formData.phoneNumber,
      address: formData.address,
      date: formData.date
    };

    try {
      const response = await fetch(
        "http://localhost:3000/api/user/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload)
        }
      );

      const data = await response.json();

      if (response.status === 201) {
        setStatusMsg({
          type: "success",
          text: data.message || "Registration successful!"
        });

        setTimeout(() => {
          navigate("/login");
        }, 1500);

      } else {
        setStatusMsg({
          type: "danger",
          text: data.message || "Registration failed!"
        });
      }

    } catch (error) {
      setStatusMsg({
        type: "danger",
        text: "Unable to connect to server"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">

        <div className="register-header">
          <div className="register-icon">
            <i className="bi bi-person-plus-fill"></i>
          </div>

          <h2>Create Account</h2>
          <p>Join Task Manager and manage your tasks easily.</p>
        </div>

        <div className="register-body">

          {statusMsg.text && (
            <div className={`register-alert ${statusMsg.type}`}>
              {statusMsg.text}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* Email */}
            <div className="register-field">
              <label>Email Address</label>

              <input
                type="email"
                name="email"
                placeholder="example@gmail.com"
                value={formData.email}
                onChange={handleChange}
                disabled={emailVerified || loading}
                required
              />
            </div>

            {/* Send OTP */}
            {!emailVerified && (
              <button
                type="button"
                className="register-btn otp-btn"
                onClick={handleSendOTP}
                disabled={loading}
              >
                <i className="bi bi-envelope"></i>
                {loading ? "Please wait..." : "Send Email OTP"}
              </button>
            )}

            {/* OTP */}
            {otpSent && !emailVerified && (
              <div className="otp-section">

                <div className="register-field">
                  <label>Enter Email OTP</label>

                  <input
                    type="text"
                    placeholder="Enter 6 digit OTP"
                    value={otp}
                    onChange={(e) =>
                      setOtp(e.target.value.replace(/\D/g, ""))
                    }
                    maxLength="6"
                    inputMode="numeric"
                  />
                </div>

                <button
                  type="button"
                  className="register-btn verify-btn"
                  onClick={handleVerifyOTP}
                  disabled={loading}
                >
                  <i className="bi bi-shield-check"></i>
                  {loading ? "Verifying..." : "Verify Email"}
                </button>

              </div>
            )}

            {/* Verified */}
            {emailVerified && (
              <div className="verified-message">
                <i className="bi bi-check-circle-fill"></i>
                Email verified successfully!
              </div>
            )}

            {/* Remaining Fields */}
            <fieldset
              className="register-fields"
              disabled={!emailVerified || loading}
            >

              <div className="register-field">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="register-field">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phoneNumber"
                  placeholder="Enter phone number"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="register-field">
                <label>Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="register-field">
                <label>Address</label>
                <textarea
                  name="address"
                  rows="3"
                  placeholder="Enter your address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <div className="register-field">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="Enter password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="register-field">
                <label>Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Re-enter password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="register-btn submit-btn"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Create Account"}
                <i className="bi bi-arrow-right"></i>
              </button>

            </fieldset>

          </form>

          <div className="register-footer">
            Already have an account?
            <Link to="/login"> Login</Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Register;
