import UserForm from "../components/UserForm";
import { Link } from "react-router-dom";

const FormPage = ({ addUser }) => {
  return (
    <div className="form-page">
      <h2>Add New User</h2>
      <UserForm addUser={addUser} />
      <p style={{ textAlign: "center", marginTop: "1.5rem", color: "#666" }}>
        <Link to="/table" style={{ color: "#e94560" }}>
          View all users →
        </Link>
      </p>
    </div>
  );
};

export default FormPage;