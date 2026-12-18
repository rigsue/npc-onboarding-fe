import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import Footer from "../auxillary/Footer";
import { updateUserPassword } from "../services/userService";
import { completeUserInvite } from "../services/invitationService";
import { useToast } from "../context/ToastContext";

import "../layout.css";
import "./Login.css";

const ChangePassword = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { showToast } = useToast();

  const token = searchParams.get("token");

  const user = useSelector((state) => state.auth.user);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const isInvitation = Boolean(token);

  const validatePassword = (password) => {
    return (
      password.length >= 12 &&
      /[A-Z]/.test(password) &&
      /[a-z]/.test(password) &&
      /\d/.test(password) &&
      /[^A-Za-z0-9]/.test(password)
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isInvitation && !currentPassword) {
      showToast("Please enter your current Password");
      return;
    }
    if (!validatePassword(newPassword)) {
      showToast(
        "Creating password must be in line with the IT Policy"
      );
      return;
    }
    if (newPassword !== confirmPassword) {
      showToast("Passwords do not much");
      return;
    }
    if (!isInvitation && newPassword === currentPassword) {
      showToast("Please create different Password");
      return;
    }
    try {
      setIsSubmitting(true);

      if (isInvitation) {
        await completeUserInvite(token, newPassword);
        showToast("Password has been created successfully!");
        navigate("/login", { replace: true });
      } else {
        const userId = user?.userId || user?.user_id;

        if (!userId) {
          throw new Error("Unable to identify account. Please login again");
        }
        await updateUserPassword(userId, { currentPassword, newPassword });

        showToast("Password changed successfully!");

        navigate("/home", { replace: true });
      }
    } catch (error) {
      showToast(error.message || "Unable to update password");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <main>
        <div className="auth-card">
          <div className="card-logo">
            <img src="/assets/signuplogo.png" 
              className="card-logo-mark"
              alt="Netrust Philippines Corporation" 
            />
          </div>
          <h1 className="form-title">
            {isInvitation ? "Set Your Password" : "Change Your Password"}
          </h1>

          <p className="auth-description">
            {isInvitation 
            ? "Welcome to Netrust Philippines Corporation Learning Management System and Onboarding Web app!"
            : "For your account security, please immediately change your temporary password"}
          </p>

          <form onSubmit={handleSubmit}>

              {!isInvitation && (
                <>
                  <label className="field-label" htmlFor="current-password">
                    Current Password
                  </label>

                  <div className="password-field">
                    <input id="current-password"
                      className="field-input"
                      type={showCurrent ? "text" : "password"} 
                      value={currentPassword}
                      autoComplete="current-password"
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      required
                    />
                    <button type="button"
                      className="hide-toggle"
                      onClick={() => setShowCurrent((prev) => !prev)}
                    >
                      {showCurrent ? "Hide" : "Show"}
                    </button>
                  </div>
                </>
              )}
              <label htmlFor="new-password"
                className="field-label"
              >
                New Password
              </label>

              <div className="password-field">
                <input id="new-password" 
                  type={showNew ?"text" : "password"} 
                  className="field-input" 
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
                <button type="button"
                  className="hide-toggle"
                  onClick={() => setShowNew((prev) => !prev)}
                >
                  {showNew ? "Hide" : "Show"}
                </button>
  
              </div>
              <label className="field-label" htmlFor="confirm-password">
                Confirm New Password
              </label>

              <div className="password-field">
                <input id="confirm-password"
                  type={showConfirm ? "text" : "password"} 
                  className="field-input"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
                <button type="button"
                  className="hide-toggle"
                  onClick={() => setShowConfirm((prev) => !prev)}
                >
                  {showConfirm ? "Hide" : "Show"}
                </button>
              </div>

              <div className="password-requirements">
                <p>Your password must meet the requirements of the IT Password Policy
                  <ul>
                    <li>At least 12 characters</li>
                    <li>One uppercase letter</li>
                    <li>One lowercase letter</li>
                    <li>One number</li>
                    <li>One special character</li>
                  </ul>
                </p>
              </div>

              <button type="submit"
                className="btn-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Processing..." : isInvitation
                  ? "Create Password" : "Change Password"}
              </button>
          </form>
        </div>
      </main>
      <Footer/>
    </div>
  )
};

export default ChangePassword;