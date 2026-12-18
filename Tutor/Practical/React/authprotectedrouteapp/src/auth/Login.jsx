import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState({});

  // Dummy User
  const dummyUser = {
    email: "admin@gmail.com",
    password: "admin123"
  };

  // Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    let newError = {};

    // Email Validation
    if (!email.trim()) {
      newError.email = "Email is required";
    }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newError.email = "Email is not valid";
    }

    // Password Validation
    if (!password) {
      newError.password = "Password is required";
    }
    else if (password.length < 6) {
      newError.password = "Password must be at least 6 characters";
    }

    setError(newError);

    // Stop if validation errors
    if (Object.keys(newError).length > 0) {
      return;
    }

    // Check Login Credentials
    if (
      email === dummyUser.email &&
      password === dummyUser.password
    ) {
      localStorage.setItem("isLoggedIn", "true");
      alert("Login Successful!");
      navigate("/", { replace: true });
    }
    else {
      setError({
        login: "Invalid Email or Password"
      });
    }
  };

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h2 className="text-center mb-4">
                Login
              </h2>
              <form onSubmit={handleSubmit} noValidate>
                {/* Email */}
                <div className="mb-3">
                  <label className="form-label fw-bold">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    className={`form-control ${error.email ? 'is-invalid' : ''}`}
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError({
                        ...error,
                        email: '',
                        login: ''
                      });
                    }}
                  />
                  {error.email && (
                    <div className="invalid-feedback">
                      {error.email}
                    </div>
                  )}
                </div>

                {/* Password */}
                <div className="mb-3">
                  <label className="form-label fw-bold">
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    className={`form-control ${error.password ? 'is-invalid' : ''}`}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError({
                        ...error,
                        password: '',
                        login: ''
                      });
                    }}
                  />
                  {error.password && (
                    <div className="invalid-feedback">
                      {error.password}
                    </div>
                  )}
                </div>

                {/* Login Error */}
                {error.login && (
                  <div className="alert alert-danger">
                    {error.login}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  className="btn btn-primary w-100 mt-2"
                >
                  Login
                </button>

              </form>

              {/* Register Link */}
              <p className="text-center mt-3 mb-0">
                Don't have an account?{" "}
                <Link to="/register">
                  Register here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Login;
