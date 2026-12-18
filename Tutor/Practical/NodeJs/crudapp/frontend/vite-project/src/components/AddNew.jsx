
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddNew.css";

const AddNew = () => {
  const navigate = useNavigate();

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
  });

  const [profilePic, setProfilePic] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    Object.keys(form).map((key) => {
      if (key === "hobbies") {
        form.hobbies.map((hobby) => {
          data.append("hobbies", hobby);
        });
      } else {
        data.append(key, form[key]);
      }
    });

    if (profilePic) {
      data.append("profilePic", profilePic);
    }

    const res = await fetch(`${API}/create`, {
      method: "POST",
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
      <h2>Add New Employee</h2>

      <form onSubmit={handleSubmit}>
        <label>First Name</label>
        <input name="firstName" value={form.firstName} onChange={handleChange} required />

        <label>Last Name</label>
        <input name="lastName" value={form.lastName} onChange={handleChange} required />

        <label>Phone</label>
        <input name="phone" value={form.phone} onChange={handleChange} required />

        <label>Email</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} required />

        <label>Password</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} required />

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
        <select name="country" value={form.country} onChange={handleChange} required>
          <option value="">Select Country</option>
          {["India", "USA", "UK", "Canada", "Australia"].map((country) => (
            <option key={country} value={country}>{country}</option>
          ))}
        </select>

        <label>Address</label>
        <textarea name="address" value={form.address} onChange={handleChange} />

        <label>Profile Picture</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setProfilePic(e.target.files[0])}
        />

        <div className="btn-group">
          <button type="submit" className="btn-submit">Add</button>
          <button type="button" className="btn-cancel" onClick={() => navigate("/")}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default AddNew;
