import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import FormPage from "./pages/FormPage";
import TablePage from "./pages/TablePage";
import "./App.css";

function App() {
  const [users, setUsers] = useState([
    { id: 1, name: "Jaxby", email: "jaxby@example.com", role: "Team Leader" },
    { id: 2, name: "Ashraf", email: "ashraf@example.com", role: "Member" },
    { id: 3, name: "Ganza", email: "ganza@example.com", role: "Member" },
    { id: 4, name: "Obed", email: "obed@example.com", role: "Team Leader" },
    { id: 5, name: "Chrisostome", email: "chrisostome@example.com", role: "Member" },
    { id: 6, name: "Samuella", email: "samuella@example.com", role: "Member" },
    { id: 7, name: "Kenny", email: "kenny@example.com", role: "Member" },
    { id: 8, name: "Prince", email: "prince@example.com", role: "Member" },
    { id: 9, name: "Olga", email: "olga@example.com", role: "Team Leader" },
  ]);

  const addUser = (user) => {
    setUsers((prev) => [...prev, { ...user, id: Date.now() }]);
  };

  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  const updateUser = (updatedUser) => {
    setUsers((prev) =>
      prev.map((user) => (user.id === updatedUser.id ? updatedUser : user))
    );
  };

  return (
    <BrowserRouter>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home users={users} />} />
          <Route path="/form" element={<FormPage addUser={addUser} />} />
          <Route
            path="/table"
            element={
              <TablePage
                users={users}
                deleteUser={deleteUser}
                updateUser={updateUser}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;