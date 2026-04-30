import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <NavLink to="/" className="brand">
        📋 ManagePro
      </NavLink>
      <ul className="nav-links">
        <li>
          <NavLink to="/" end>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/form">Add User</NavLink>
        </li>
        <li>
          <NavLink to="/table">View Users</NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;