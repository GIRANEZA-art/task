import { Link } from "react-router-dom";

const Home = ({ users }) => {
  const totalUsers = users.length;
  const leaders = users.filter((u) => u.role === "Team Leader").length;
  const members = users.filter((u) => u.role === "Member").length;

  return (
    <div className="home">
      <h1>Welcome to ManagePro</h1>
      <p className="subtitle">
        Your simple management system for team members and roles.
      </p>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{totalUsers}</div>
          <div className="stat-label">Total Members</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{leaders}</div>
          <div className="stat-label">Team Leaders</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{members}</div>
          <div className="stat-label">Members</div>
        </div>
      </div>

      <div className="quick-actions">
        <Link to="/form" className="btn btn-primary">
          ➕ Add New User
        </Link>
        <Link to="/table" className="btn btn-secondary">
          📋 View All Users
        </Link>
      </div>
    </div>
  );
};

export default Home;