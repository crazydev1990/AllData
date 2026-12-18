
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState({
    type: "",
    text: ""
  });

  // Login
  const handleLogin = async (e) => {
    e.preventDefault();

    setStatusMsg({ type: "", text: "" });
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:3000/api/user/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email,
            password
          })
        }
      );

      const result = await response.json();

      if (!response.ok) {
        setStatusMsg({
          type: "danger",
          text: result.message || "Login failed"
        });
        return;
      }

      localStorage.setItem("token", result.token);
      localStorage.setItem("user", JSON.stringify(result.user));

      setStatusMsg({
        type: "success",
        text: "Login successful!"
      });

      setTimeout(() => {
        navigate("/");
      }, 1000);

    } catch (error) {
      setStatusMsg({
        type: "danger",
        text: "Unable to connect to server"
      });

      console.log(error);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <div className="login-card">

        {/* Header */}
        <div className="login-header">

          <div className="login-icon">
            <i className="bi bi-person-circle"></i>
          </div>

          <h2>Welcome Back!</h2>

          <p>
            Login to continue managing your tasks.
          </p>

        </div>

        {/* Body */}
        <div className="login-body">

          {statusMsg.text && (
            <div className={`login-alert ${statusMsg.type}`}>
              {statusMsg.text}
            </div>
          )}

          <form onSubmit={handleLogin}>

            {/* Email */}
            <div className="login-field">

              <label>Email Address</label>

              <div className="login-input-box">
                <i className="bi bi-envelope"></i>

                <input
                  type="email"
                  placeholder="example@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>

            </div>

            {/* Password */}
            <div className="login-field">

              <label>Password</label>

              <div className="login-input-box">
                <i className="bi bi-lock"></i>

                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>

            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="login-btn"
              disabled={loading}
            >
              {loading ? "Please wait..." : "Login"}

              {!loading && (
                <i className="bi bi-arrow-right"></i>
              )}
            </button>

          </form>

          {/* Footer */}
          <div className="login-footer">

            <p>
              Don't have an account?
              <Link to="/register"> Register</Link>
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Login;
