import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import AdminHeaderActions from "../../auxillary/AdminHeaderActions";
import AdminFooter from "../../auxillary/AdminFooter";

import AddUserModal from "../../auxillary/users/AddUserModal";
import EditUserModal from "../../auxillary/users/EditUserModal";

import { useToast } from "../../context/ToastContext";

import {
  getUsers, registerUser, updateUser, deactivateUser, activateUser,
} from "../../services/userService";

import { getDepartments } from "../../services/departmentService";
import { getRoles } from "../../services/roleService";
import { resendUserInvite } from "../../services/invitationService";

import "../../auxillary/AdminLayout.css";
import "./UserDashboard.css";

export default function SuperAdminDashboard() {
  const currentUser = useSelector((state) => state.auth.user);

  const { showToast } = useToast();

  const [users, setUsers] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [roles, setRoles] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [addOpen, setAddOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [resendingUserId, setResendingUserId] = useState(null);
  const [confirmResendUser, setConfirmResendUser] = useState(null);

  // GET USERS
  const fetchUsers = async () => {

    try {
      setLoading(true);

      const response = await getUsers();

      setUsers(response.data ?? []);
      setError(null);

    } catch (err) {
      console.error("Error fetching users:", err);

      setError("Unable to load user accounts.");

      showToast?.(
        err.message,
        "showToast error here"
      );
    } finally {
      setLoading(false);
    }
  };

  // GET DEPARTMENTS
  const fetchDepartments = async () => {

    try {
      const response = await getDepartments();

      setDepartments(response.data ?? []);

    } catch (err) {
      console.error( "Error fetching departments:", err);

      showToast?.( err.message, "showToast error here" );
    }
  };

  // GET ROLES
  const fetchRoles = async () => {

    try {
      const response = await getRoles();

      setRoles(response.data ?? []);

    } catch (err) {
      console.error(
        "Error fetching roles:",
        err
      );
      showToast?.(err.message, "showToast error here");
    }
  };

  // INITIAL DATA LOAD
  useEffect(() => {

    fetchUsers();
    fetchDepartments();
    fetchRoles();
  }, []);

  // CREATE USER
  const handleCreateUser = async (userData) => {
    try {
      const response = await registerUser(userData);

      console.log("Create user response:", response);

      showToast("Account created");

      await fetchUsers();

      setAddOpen(false);

    } catch (err) {
      console.error( "Error creating user:", err);

      throw err;
    }
  };

  // UPDATE USER
  const handleSaveEdit = async (userData) => {
    try {
      const response = await updateUser(
        editingUser.user_id,
        userData
/*         userData.userId,
        {
          firstName: userData.firstName,
          lastName: userData.lastName,
          email: userData.email,
          contactNumber: userData.contactNumber,
          employeeNumber: userData.employeeNumber,
          position: userData.position,
          roleId: userData.roleId,
          departmentId: userData.departmentId,
          updatedBy: currentUser?.userId,
        } */
      );
      console.log("Update user response:", response);

      showToast("Account updated successfully");

      await fetchUsers();

      setEditingUser(null);

    } catch (err) {
      console.error("Error updating user:", err);

      showToast?.(err.message, "showToast error here");
      throw err;
    }
  };

  // ACTIVATE / DEACTIVATE USER
  const handleToggleStatus = async (
    userId, isActive
  ) => {
    try {
      if (isActive) {

        await deactivateUser(userId);

        showToast("User deactivated successfully");

      } else {
        await activateUser(userId);
        
        showToast("User activated successfully");
      }
      await fetchUsers();

    } catch (err) {
      console.error("Error changing user status:", err);

      showToast?.( err.message, "showToast error here");
    }
  };

  const handleResendInvitation = async () => {
    if (!confirmResendUser) return;

    const user = await confirmResendUser;

    try {
        setResendingUserId(user.user_id);

        const response = await resendUserInvite(user.user_id);

        showToast(response.message);

        setConfirmResendUser(null);

        await fetchUsers();

    } catch (error) {
        console.error("Resend invitation error:", error);

        showToast(error.message || "Unable to resend invitation.");

    } finally {
        setResendingUserId(null);
    }
};

  // RENDER
  return (
    <div className="admin-shell">
      <div className="admin-main">
        <header className="announce-banner">
          <div>
            <h1>User Accounts</h1>
            <p>
              Create and manage Local User and
              Admin User accounts for your
              organization.
            </p>
          </div>

          <div className="admin-header-actions">
            <AdminHeaderActions />
          </div>

        </header>

        <div className="announce-body">
          <div className="admin-sidebar-page">
            <div className="admin-modules-heading">
              <span className="date-btn-like">
                {users.length} total accounts
              </span>
              <button
                type="button"
                className="date-btn-like"
                onClick={() => setAddOpen(true)}
              >
                + Add User
              </button>
            </div>

            <section className="users-table-card">
              <table className="users-simple-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Email</th>
                    <th>Employee Number</th>
                    <th>Contact Number</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Position</th>
                    <th>Department</th>
                    <th>Invitation</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>

                  {loading ? (
                    <tr>
                      <td
                        colSpan={10}
                        className="admin-table-empty"
                      >
                        Loading...
                      </td>
                    </tr>
                  ) : error ? (
                    <tr>
                      <td
                        colSpan={10}
                        className="admin-table-empty"
                      >
                        {error}
                      </td>
                    </tr>
                  ) : users.length === 0 ? (
                    <tr>
                      <td
                        colSpan={10}
                        className="admin-table-empty"
                      >
                        No users found.
                      </td>
                    </tr>
                  ) : (
                    users.map((user) => (
                      <tr key={user.user_id}>

                        <td>{user.first_name}{" "}{user.last_name}</td>

                        <td>{user.email}</td>

                        <td>{user.employee_number}</td>

                        <td>{user.contact_number}</td>

                        <td>{user.role_name}</td>

                        <td>{user.is_active ? "Active" : "Inactive"}</td>

                        <td>{user.position}</td>

                        <td>{user.department_name}</td>
                        <td>
                          {user.invitation_status === "expired" ? (
                            <span className="invitation-status expired">
                                Expired
                            </span>
                          ) : user.invitation_status === "pending" ? (
                            <span className="invitation-status pending">
                                Pending
                            </span>
                          ) : user.invitation_status === "completed" ? (
                            <span className="invitation-status completed">
                                Completed
                            </span>
                          ) : user.invitation_status === "revoked" ? (
                            <span className="invitation-status revoked">
                                Revoked
                            </span>
                          ) : user.invitation_status === "temporary_password" ? (
                            <span className="invitation-status temporary">
                                Temporary Password
                            </span>
                          ) : (
                            <span className="invitation-status">
                                Not Sent
                            </span>
                          )}
                        </td>

                        <td>
                          <div className="announce-card-actions users-row-actions">
                            {user.is_active &&
                              ["expired", "pending", "revoked"].includes(
                                  user.invitation_status
                              ) && (
                                  <button
                                      type="button"
                                      title="Resend invitation"
                                      aria-label="Resend invitation"
                                      disabled={resendingUserId === user.user_id}
                                      onClick={() => setConfirmResendUser(user)}
                                  >
                                      {resendingUserId === user.user_id
                                          ? "Sending..."
                                          : "Resend Invite"}
                                  </button>
                              )}
                            <button
                              type="button"
                              aria-label="Edit"
                              onClick={() => setEditingUser(user)}
                            >
                              <svg
                                viewBox="0 0 24 24"
                                width="15"
                                height="15"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                              >
                                <path d="M12 20h9" />
                                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
                              </svg>
                            </button>

                            <button
                              type="button"
                              className={
                                user.is_active
                                  ? "status-toggle active" : "status-toggle inactive"
                              }
                              aria-label={
                                user.is_active ? "Deactivate" : "Activate"
                              }
                              title={
                                user.is_active ? "Deactivate user" : "Activate user"
                              }
                              onClick={() =>
                                handleToggleStatus(
                                  user.user_id, user.is_active
                                )
                              }
                            >
                              <svg
                                viewBox="0 0 24 24"
                                width="15"
                                height="15"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M12 2v10" />
                                <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </section>
          </div>

        </div>
        <AdminFooter />
      </div>

      {/* ADD USER */}
      {addOpen && (
        <AddUserModal
          roles={roles}
          departments={departments}
          onClose={() => setAddOpen(false)}
          onSubmit={handleCreateUser}
        />
      )}

      {confirmResendUser && (
          <div className="add_edit-modal-overlay">
              <div
                  className="add_edit-modal-box"
                  onClick={(e) => e.stopPropagation()}
              >
                  <div className="materials-modal-head">
                      <h2>RESEND INVITATION</h2>
                  </div>

                  <div className="materials-modal-body">
                      <p>
                          Are you sure you want to resend the
                          account invitation to:
                      </p>

                      <strong>
                          {confirmResendUser.first_name}{" "}
                          {confirmResendUser.last_name}
                      </strong>

                      <p>
                          {confirmResendUser.email}
                      </p>

                      <p>
                          The previous invitation link will be
                          invalidated, and a new link will be
                          generated with a 24-hour expiration.
                      </p>
                  </div>

                  <div className="materials-modal-footer">
                      <div className="materials-modal-footer-btns">
                          <button
                              type="button"
                              className="materials-cancel-btn"
                              disabled={resendingUserId !== null}
                              onClick={() => setConfirmResendUser(null)}
                          >
                              Cancel
                          </button>

                          <button
                              type="button"
                              className="materials-primary-btn"
                              disabled={resendingUserId !== null}
                              onClick={handleResendInvitation}
                          >
                              {resendingUserId !== null
                                  ? "Sending..."
                                  : "Resend Invitation"}
                          </button>
                      </div>
                  </div>
              </div>
          </div>
      )}


      {/* EDIT USER */}
      {editingUser && (
        <EditUserModal
          initial={editingUser}
          roles={roles}
          departments={departments}
          onClose={() => setEditingUser(null)}
          onSave={handleSaveEdit}
        />
      )}
    </div>
  );
}