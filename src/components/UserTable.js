import { useState } from "react";

const UserTable = ({ users, deleteUser, updateUser }) => {
  const [search, setSearch] = useState("");
  const [editUser, setEditUser] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    role: "",
    password: "",
  });
  const [showEditPassword, setShowEditPassword] = useState(false);

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase())
  );

  const openEdit = (user) => {
    setEditUser(user);
    setEditForm({
      name: user.name,
      email: user.email,
      role: user.role,
      password: "",
    });
    setShowEditPassword(false);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const saveEdit = (e) => {
    e.preventDefault();
    if (!editForm.name.trim() || !editForm.email.trim()) return;

    const updatedUser = {
      ...editUser,
      name: editForm.name,
      email: editForm.email,
      role: editForm.role,
    };

    if (editForm.password.trim()) {
      updatedUser.password = "••••••••";
    }

    updateUser(updatedUser);
    setEditUser(null);
  };

  return (
    <>
      <div className="table-controls">
        <input
          type="text"
          className="search-input"
          placeholder="🔍 Search by name, email, or role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <span className="record-count">
          {filteredUsers.length} record{filteredUsers.length !== 1 ? "s" : ""}
        </span>
      </div>

      {filteredUsers.length === 0 ? (
        <div className="empty-state">
          {search
            ? "No users match your search."
            : "No users yet. Go to Add User to create one!"}
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Reg. Date</th>
                <th>Password</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user, index) => (
                <tr key={user.id}>
                  <td>{index + 1}</td>
                  <td>{user.name}</td>
                  <td>
                    <span className="email-display">{user.email}</span>
                    {user.email.endsWith("@gmail.com") && (
                      <span className="verified-tag" title="@gmail.com verified">✓</span>
                    )}
                  </td>
                  <td>
                    <span className="date-display">{user.registrationDate}</span>
                  </td>
                  <td>
                    <code className="password-display">{user.password}</code>
                  </td>
                  <td>
                    <span className={`role-badge ${user.role === "Team Leader" ? "leader" : "member"}`}>
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <div className="actions-cell">
                      <button className="btn btn-edit" onClick={() => openEdit(user)}>✏️ Edit</button>
                      <button className="btn btn-delete" onClick={() => deleteUser(user.id)}>🗑️ Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ---------- EDIT MODAL ---------- */}
      {editUser && (
        <div className="modal-overlay" onClick={() => setEditUser(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>✏️ Edit User</h3>
            <form onSubmit={saveEdit}>
              <div className="form-group">
                <label htmlFor="edit-name">Full Name</label>
                <input
                  id="edit-name"
                  type="text"
                  name="name"
                  value={editForm.name}
                  onChange={handleEditChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-email">Email Address</label>
                <input
                  id="edit-email"
                  type="email"
                  name="email"
                  value={editForm.email}
                  onChange={handleEditChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-password">
                  New Password{" "}
                  <span className="optional-tag">
                    (leave blank to keep current)
                  </span>
                </label>
                <div className="password-wrapper">
                  <input
                    id="edit-password"
                    type={showEditPassword ? "text" : "password"}
                    name="password"
                    value={editForm.password}
                    onChange={handleEditChange}
                    placeholder="Enter new password or leave empty"
                  />
                  <button
                    type="button"
                    className="toggle-password-btn"
                    onClick={() => setShowEditPassword((prev) => !prev)}
                    tabIndex={-1}
                    aria-label={
                      showEditPassword ? "Hide password" : "Show password"
                    }
                    title={
                      showEditPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showEditPassword ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                        <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="edit-role">Role</label>
                <select
                  id="edit-role"
                  name="role"
                  value={editForm.role}
                  onChange={handleEditChange}
                >
                  <option value="Member">Member</option>
                  <option value="Team Leader">Team Leader</option>
                </select>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-cancel"
                  onClick={() => setEditUser(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  💾 Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default UserTable;