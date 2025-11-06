import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EditUser({ users, setUsers }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const userToEdit = users.find((u) => u.id === Number(id));
  const [formData, setFormData] = useState(userToEdit || {});

  useEffect(() => {
    if (!userToEdit) navigate("/");
  }, [userToEdit, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedUsers = users.map((u) => (u.id === Number(id) ? formData : u));
    setUsers(updatedUsers);
    navigate("/");
  };

  return (
    <div className="edit-container">
      <h2 className="edit-title">Edit User</h2>
      <form className="edit-form" onSubmit={handleSubmit}>
        <input type="text" name="firstName" value={formData.firstName || ""} onChange={handleChange} />
        <input type="text" name="lastName" value={formData.lastName || ""} onChange={handleChange} />
        <input type="email" name="email" value={formData.email || ""} onChange={handleChange} />
        <input type="tel" name="mobileNumber" value={formData.mobileNumber || ""} onChange={handleChange} />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default EditUser;
