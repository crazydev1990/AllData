import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Register = () => {
  const initialData = {
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    dob: '',
    gender: '',
    hobbies: [],
    image: '',
    address: '',
    agree: false,
  };

  const [formData, setFormData] = useState(initialData);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleHobbyChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setFormData({
        ...formData,
        hobbies: [...formData.hobbies, value],
      });
    } else {
      setFormData({
        ...formData,
        hobbies: formData.hobbies.filter((hobby) => hobby !== value),
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Password ane Confirm Password match check
    if (formData.password !== formData.confirmPassword) {
      alert('Password and Confirm Password do not match!');
      return;
    }

    console.log('Submitted Data:', formData);
    alert('Registration Successful!');
  };

  const handleReset = () => {
    setFormData(initialData);
  };

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h2 className="text-center mb-4">Register Form</h2>

              <form onSubmit={handleSubmit}>
                {/* Full Name */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    className="form-control"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Password */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Password</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Confirm Password */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    className="form-control"
                    placeholder="Re-enter password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Phone Number */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    className="form-control"
                    placeholder="Enter phone number"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                {/* Date of Birth */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Date of Birth</label>
                  <input
                    type="date"
                    name="dob"
                    className="form-control"
                    value={formData.dob}
                    onChange={handleChange}
                  />
                </div>

                {/* Gender - Radio Buttons */}
                <div className="mb-3">
                  <label className="form-label fw-bold d-block">Gender</label>
                  <div className="form-check form-check-inline">
                    <input
                      type="radio"
                      name="gender"
                      id="male"
                      value="Male"
                      className="form-check-input"
                      checked={formData.gender === 'Male'}
                      onChange={handleChange}
                    />
                    <label className="form-check-label" htmlFor="male">Male</label>
                  </div>
                  <div className="form-check form-check-inline">
                    <input
                      type="radio"
                      name="gender"
                      id="female"
                      value="Female"
                      className="form-check-input"
                      checked={formData.gender === 'Female'}
                      onChange={handleChange}
                    />
                    <label className="form-check-label" htmlFor="female">Female</label>
                  </div>
                  <div className="form-check form-check-inline">
                    <input
                      type="radio"
                      name="gender"
                      id="other"
                      value="Other"
                      className="form-check-input"
                      checked={formData.gender === 'Other'}
                      onChange={handleChange}
                    />
                    <label className="form-check-label" htmlFor="other">Other</label>
                  </div>
                </div>

                {/* Hobbies - Multiple Checkboxes */}
                <div className="mb-3">
                  <label className="form-label fw-bold d-block">Hobbies</label>
                  {['Reading', 'Music', 'Sports', 'Coding'].map((hobby) => (
                    <div className="form-check form-check-inline" key={hobby}>
                      <input
                        type="checkbox"
                        id={hobby}
                        value={hobby}
                        className="form-check-input"
                        checked={formData.hobbies.includes(hobby)}
                        onChange={handleHobbyChange}
                      />
                      <label className="form-check-label" htmlFor={hobby}>
                        {hobby}
                      </label>
                    </div>
                  ))}
                </div>

                {/* Image - Static Dropdown */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Select Image</label>
                  <select
                    name="image"
                    className="form-select"
                    value={formData.image}
                    onChange={handleChange}
                    required
                  >
                    <option value="">-- Select an Image --</option>
                    <option value="image1.jpg">Avatar 1</option>
                    <option value="image2.jpg">Avatar 2</option>
                    <option value="image3.jpg">Avatar 3</option>
                    <option value="image4.jpg">Avatar 4</option>
                  </select>
                </div>

                {/* Image Preview */}
                {formData.image && (
                  <div className="text-center mb-3">
                    <img
                      src={formData.image}
                      alt="Selected Preview"
                      className="rounded-circle border border-primary"
                      width="80"
                      height="80"
                    />
                  </div>
                )}

                {/* Address */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Address</label>
                  <textarea
                    name="address"
                    rows="3"
                    className="form-control"
                    placeholder="Enter your address"
                    value={formData.address}
                    onChange={handleChange}
                  ></textarea>
                </div>

                {/* Terms & Conditions */}
                <div className="form-check mb-4">
                  <input
                    type="checkbox"
                    name="agree"
                    id="agree"
                    className="form-check-input"
                    checked={formData.agree}
                    onChange={handleChange}
                    required
                  />
                  <label className="form-check-label" htmlFor="agree">
                    I agree to the Terms & Conditions
                  </label>
                </div>

                {/* Buttons */}
                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary w-100">
                    Register
                  </button>
                  <button type="button" onClick={handleReset} className="btn btn-secondary w-100">
                    Reset
                  </button>
                  <p>
                    Already have an account?
                    <Link to="/login"> Login</Link>
                 </p>
                </div>
                
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
