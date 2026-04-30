import UserTable from "../components/UserTable";
import { Link } from "react-router-dom";

const TablePage = ({ users, deleteUser, updateUser }) => {
  return (
    <div className="table-page">
      <h2>User Directory</h2>
      <UserTable
        users={users}
        deleteUser={deleteUser}
        updateUser={updateUser}
      />
      <p style={{ textAlign: "center", marginTop: "1.5rem", color: "#666" }}>
        <Link to="/form" style={{ color: "#e94560" }}>
          ➕ Add a new user
        </Link>
      </p>
    </div>
  );
};

export default TablePage;