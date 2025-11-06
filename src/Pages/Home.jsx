import React from 'react'
import UserTable from '../Component/UserTable.jsx';
import RegistrationForm from '../Component/RegistrationForm.jsx';
function Home({users, setUsers}) {
  return (
      <div style={{ margin: "40px auto" }}>
     
      <RegistrationForm users={users} setUsers={setUsers} />

     
      <UserTable users={users} />
    </div>
  )
}

export default Home
