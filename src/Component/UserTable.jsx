import React from "react";
import { Link } from "react-router-dom";
import { FaPencilAlt } from "react-icons/fa";

function UserTable({ users }) {
  return (
    <div className="user-table">
    <h2 style={{color: "black", textAlign: "center" }}>All Registered Users</h2>
    <table border="1" width="100%" style={{ marginTop: "20px" }}>
       
      <thead>
        <tr style={{ background: "#000", color: "#fff" }}>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Edit</th>
        </tr>
      </thead>
      <tbody>
        {users.length === 0 ? (
          <tr>
            <td colSpan="4" style={{ textAlign: "center" }}>
              No data found
            </td>
          </tr>
          ) : (
          users.map((user) => {
            return (
              <tr key={user.id}>
                <td>
                  {user.firstName} {user.lastName}
                </td>
                <td>{user.email}</td>
                <td>{user.mobileNumber}</td>
                <td>
                <Link to={`/edit/${user.id}`}> <FaPencilAlt /></Link>
              </td>
              </tr>
            );
          })
        )}
      </tbody>
    </table>
    </div>
  );
}

export default UserTable;
