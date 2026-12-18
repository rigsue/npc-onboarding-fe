import React, { useEffect, useState } from "react";
import { useToast } from "../../context/ToastContext";

export default function AddUserModal({
  roles, departments, onClose, onSubmit,
}) {  
  const { showToast } = useToast();

  const [first_name, setFirstName] = useState("");
  const [last_name, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [contact_number, setContactNumber] = useState("");
  const [employee_number, setEmployeeNumber] = useState("");
  const [position, setPosition] = useState("");
  const [role_id, setRoleId] = useState("");
  const [department_id, setDepartmentId] = useState("");

  const [access_mode, setAccessMode] = useState("invite");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
/* 
  useEffect(() => {return () => {resetForm();};
  }, []); */

  const resetForm = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setContactNumber("");
    setEmployeeNumber("");
    setPosition("");
    setRoleId("");
    setDepartmentId("");
    setAccessMode("invite");
    setPassword("");
    setShowPassword(false);
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  const validateContactNumber = (contactNumber) => {
    const cleaned = contactNumber.replace(/[\s()-]/g, "");

    return /^\+?\d{10,15}$/.test(cleaned);
  };

  const validatePassword = (password) => {
    return (
      password.length >= 12 &&
      /[A-Z]/.test(password) &&
      /[a-z]/.test(password) &&
      /\d/.test(password) &&
      /[^A-Za-z0-9]/.test(password)
    );
  };

  const canSubmit =
    first_name.trim() &&
    last_name.trim() &&
    email.trim() &&
    contact_number.trim() &&
    employee_number.trim() &&
    position.trim() &&
    role_id &&
    department_id &&
    (access_mode === "invite" || password.length > 0) &&
    !isSubmitting;

  const handleSubmit = async () => {
    if (!canSubmit) return;

    const trimmedEmail = email.trim();
    const trimmedContact = contact_number.trim();
    // const trimmedPassword = password;


    if (!validateEmail(trimmedEmail)) {
      showToast("Please enter a valid email address");
      return;
    }

    if (!validateContactNumber(trimmedContact)) {
      showToast("Please enter a valid contact number (10-15 digits)");
      return;
    }

    if (
      access_mode === "temporary_password" &&
      !validatePassword(password)
    ) {
      showToast("Creating password must be in line with the IT Policy");
      return;
    }
    const userData = {
      firstName: first_name.trim(),
      lastName: last_name.trim(),
      email: trimmedEmail,
      contactNumber: trimmedContact,
      employeeNumber: employee_number.trim(),
      position: position.trim(),
      roleId: Number(role_id),
      departmentId: Number(department_id),
      
      accessMode: access_mode,

      ...(access_mode === "temporary_password" && {
        password,
      }),
    };
    try {
      setIsSubmitting(true);

      await onSubmit(userData);
      
      resetForm();
      onClose();

    } catch (error) {
      showToast(error.message || "Unable to create user")
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="add_edit-modal-overlay" onClick={onClose}
    >
      <div className="add_edit-modal-box"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="materials-modal-head">

          <h2>ADD USER</h2>

          <button
            type="button"
            className="materials-modal-close"
            aria-label="Close"
            onClick={onClose}
          >
            &times;
          </button>

        </div>
        <div className="materials-modal-body add_edit-modal-scroll">
          <div className="users-add-header">
            <div className="users-add-icon">
              <span className="users-add-dot dot-a"></span>
              <span className="users-add-dot dot-b"></span>
              <span className="users-add-plus">+</span>
            </div>

            <p>
              Add employee account for the Onboarding/LMS
            </p>
          </div>

          <label className="materials-field">
            <span className="materials-field-label">
              First Name
              <span className="users-req">*</span>
            </span>

            <input
              type="text"
              placeholder="e.g Maria"
              value={first_name}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </label>

          <label className="materials-field">
            <span className="materials-field-label">
              Last Name
              <span className="users-req">*</span>
            </span>

            <input
              type="text"
              placeholder="e.g Santos"
              value={last_name}
              onChange={(e) => setLastName(e.target.value)}
            />
          </label>

          <label className="materials-field">
            <span className="materials-field-label">
              Email
              <span className="users-req">*</span>
            </span>

            <input
              type="email"
              placeholder="mariasantos@netrust.com.ph"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label className="materials-field">
            <span className="materials-field-label">
              Contact Number
              <span className="users-req">*</span>
            </span>

            <input
              type="text"
              placeholder="+63 912 4567 896"
              value={contact_number}
              onChange={(e) => setContactNumber(e.target.value)}
            />
          </label>

          <label className="materials-field">
            <span className="materials-field-label">
              Employee Number
              <span className="users-req">*</span>
            </span>

            <input
              type="text"
              placeholder="N0187"
              value={employee_number}
              onChange={(e) => setEmployeeNumber(e.target.value)}
            />
          </label>

          <label className="materials-field">
            <span className="materials-field-label">
              Position
              <span className="users-req">*</span>
            </span>

            <input
              type="text"
              placeholder="Service Engineer"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
            />
          </label>

          <label className="materials-field">
            <span className="materials-field-label">
              Role<span className="users-req">*</span>
            </span>

            <select
              value={role_id}
              onChange={(e) => setRoleId(e.target.value)}
            >
              <option value="">Select Role</option>

              {roles.map((role) => (
                <option
                  key={role.role_id}
                  value={role.role_id}
                >
                  {role.role_name}
                </option>
              ))}
            </select>
          </label>

          <label className="materials-field">
            <span className="materials-field-label">
              Department
              <span className="users-req">*</span>
            </span>

            <select
              value={department_id}
              onChange={(e) => setDepartmentId(e.target.value)}
            >
              <option value="">Select Department</option>

              {departments.map((department) => (
                <option
                  key={department.department_id}
                  value={department.department_id}
                >
                  {department.department_name}
                </option>
              ))}
            </select>
          </label>

          <div className="materials-field">
            <span className="materials-field-label">
              Initial Account Access
            </span>

            <div className="users-access-toggle">
              <button type="button"
                className={access_mode === "invite" ? "active" : ""}
                onClick={() => {
                  setAccessMode("invite");
                  setPassword("");
                }}
              >
                  Invitation Link
              </button>

              <button type="button" 
                className={access_mode === "temporary_password" ? "active" : ""}              
                onClick={() => setAccessMode("temporary_password")}
              >
                Set Password
              </button>
            </div>
          </div>

          {access_mode === "invite" ? (
            <div className="users-add-note">
              <p>
                An invitation email will be sent to the user.
                The link expires after 24 hours and can only be used once.
              </p>
              <p>
                The user will create their own password before
                accessing the LMS.
              </p>
            </div>
          ) : (
            <>
              <label className="materials-field">
                <span className="materials-field-label">
                  <span className="password-label-content">
                    Temporary Password
                    <button type="button"
                      className="hide-toggle" 
                      onClick={() => setShowPassword((prev) => !prev)}
                    >
                      <svg 
                        viewBox="0 0 24 24" 
                        width="16" height="16" 
                        fill="white" 
                        stroke="currentColor" 
                        strokeWidth="1.8"
                      >
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
                        <circle cx="12" cy="12" r="3" />
                      {!showPassword && ( 
                        <line x1="3" y1="21" x2="21" y2="3" />
                        )}
                      </svg>
                    </button>
                      {showPassword ? " Hide ?" : " Show ?"}
                  </span>
                  <span className="users-req">*</span>
                </span>
                
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Set a temporary password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>
{/*               <div className="users-access-toggle">
                <button type="button"
                  className="active"
                  onClick={() => setAccessMode("invite")}
                >
                  Go back to <strong>Invitation Link</strong> 
                </button>
              </div> */}
            </>
          )}
        </div>

        <div className="materials-modal-footer">
          <span className="materials-file-count"></span>

          <div className="materials-modal-footer-btns">
            <button type="button"
              className="materials-cancel-btn"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button type="button"
              className="materials-primary-btn"
              onClick={handleSubmit}
              disabled={!canSubmit}
            >
              {
                isSubmitting ? "Creating..." : access_mode === "invite"
                  ? "Create & Send Invite" : "Create Account"
              }
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}