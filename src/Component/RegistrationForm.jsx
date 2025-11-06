import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function RegistrationForm({ users, setUsers }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobileNumber: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newUser = { ...formData, id: Date.now() };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);

    // Save to localStorage
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    // Reset form
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      mobileNumber: "",
    });

    // Redirect to user list page
    navigate("/userlist");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", flexDirection: "column", gap: "10px" }}
      className="registration-form"
    >
       <h2 style={{color: "black", textAlign: "center"}}>Registration Form</h2>
      <input
        onChange={handleChange}
        type="text"
        value={formData.firstName}
        name="firstName"
        placeholder="Enter your first name"
        required
      />
      <input
        onChange={handleChange}
        type="text"
        value={formData.lastName}
        name="lastName"
        placeholder="Enter your last name"
        required
      />
      <input
        onChange={handleChange}
        type="email"
        value={formData.email}
        name="email"
        placeholder="Enter your email"
        required
      />
      <input
        onChange={handleChange}
        type="tel"
        value={formData.mobileNumber}
        name="mobileNumber"
        placeholder="Enter your mobile number"
        required
      />
      <button type="submit">Submit</button>
    </form>
  );
}

export default RegistrationForm;
