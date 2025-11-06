import react, { useState, useEffect } from "react";
import Home from "./Pages/Home";
import EditUser from "./Pages/EditUser";
import { Routes, Route } from "react-router-dom";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem("users"));
    if (savedUsers) setUsers(savedUsers);
  }, []);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  return (
    <Routes>
      <Route path="/" element={<Home users={users} setUsers={setUsers} />} />
      <Route path="/userlist" element={<Home users={users} setUsers={setUsers} />} />
      <Route path="/edit/:id" element={<EditUser users={users} setUsers={setUsers} />} />
    </Routes>
  );
}
export default App;