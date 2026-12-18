
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./AddNew.css";

const Edit = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const API = "http://localhost:3000/api/user";

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: "",
    gender: "",
    hobbies: [],
    country: "",
    address: "",
    profilePic: "",
  });

  const [profilePic, setProfilePic] = useState(null);

  // Get Employee
  const getEmployee = async () => {
    const res = await fetch(`${API}/${id}`);
    const data = await res.json();

    setForm({
      firstName: data.firstName || "",
      lastName: data.lastName || "",
      phone: data.phone || "",
      email: data.email || "",
      password: "",
      gender: data.gender || "",
      hobbies: data.hobbies || [],
      country: data.country || "",
      address: data.address || "",
      profilePic: data.profilePic || "",
    });
  };

  useEffect(() => {
    getEmployee();
  }, [id]);

  // Handle Input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Hobbies
  const handleHobby = (e) => {
    const value = e.target.value;

    if (e.target.checked) {
      setForm({
        ...form,
        hobbies: [...form.hobbies, value],
      });
    } else {
      setForm({
        ...form,
        hobbies: form.hobbies.filter((hobby) => hobby !== value),
      });
    }
  };

  // Update Employee
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    data.append("firstName", form.firstName);
    data.append("lastName", form.lastName);
    data.append("phone", form.phone);
    data.append("email", form.email);
    data.append("password", form.password);
    data.append("gender", form.gender);
    data.append("hobbies", JSON.stringify(form.hobbies));
    data.append("country", form.country);
    data.append("address", form.address);

    if (profilePic) {
      data.append("profilePic", profilePic);
    }

    const res = await fetch(`${API}/${id}`, {
      method: "PUT",
      body: data,
    });

    const result = await res.json();

    if (res.ok) {
      alert(result.message);
      navigate("/");
    } else {
      alert(result.message);
    }
  };

  return (
    <div className="form-container">
      <h2>Edit Employee</h2>

      <form onSubmit={handleSubmit}>
        <label>First Name</label>
        <input
          name="firstName"
          value={form.firstName}
          onChange={handleChange}
          required
        />

        <label>Last Name</label>
        <input
          name="lastName"
          value={form.lastName}
          onChange={handleChange}
          required
        />

        <label>Phone</label>
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label>Password (Leave blank to keep old password)</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
        />

        <label>Gender</label>
        <div className="option-group">
          {["Male", "Female", "Other"].map((gender) => (
            <label key={gender} className="inline-option">
              <input
                type="radio"
                name="gender"
                value={gender}
                checked={form.gender === gender}
                onChange={handleChange}
                required
              />
              {gender}
            </label>
          ))}
        </div>

        <label>Hobbies</label>
        <div className="option-group">
          {["Reading", "Music", "Sports", "Traveling"].map((hobby) => (
            <label key={hobby} className="inline-option">
              <input
                type="checkbox"
                value={hobby}
                checked={form.hobbies.includes(hobby)}
                onChange={handleHobby}
              />
              {hobby}
            </label>
          ))}
        </div>

        <label>Country</label>
        <select
          name="country"
          value={form.country}
          onChange={handleChange}
          required
        >
          <option value="">Select Country</option>
          {["India", "USA", "UK", "Canada", "Australia"].map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>

        <label>Address</label>
        <textarea
          name="address"
          value={form.address}
          onChange={handleChange}
        />

        <label>Current Profile Picture</label>

        {form.profilePic && (
          <img
            src={`http://localhost:3000/uploads/${form.profilePic}`}
            alt="Profile"
            width="80"
            height="80"
            style={{
              display: "block",
              borderRadius: "50%",
              objectFit: "cover",
              marginBottom: "10px",
            }}
          />
        )}

        <label>Change Profile Picture</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setProfilePic(e.target.files[0])}
        />

        <div className="btn-group">
          <button type="submit" className="btn-submit">
            Update
          </button>

          <button
            type="button"
            className="btn-cancel"
            onClick={() => navigate("/")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default Edit;
