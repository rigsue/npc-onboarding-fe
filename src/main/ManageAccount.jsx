import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import ProfilePhoto from '../auxillary/ProfilePhoto';
import { useToast } from '../context/ToastContext';
import { getUserById, updateUser, updateUserPassword } 
from '../services/userService';

function EditIcon() {
  return (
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
  );
}

function ChevronIcon() {
  return (
    <svg 
      className="row-chevron" 
      viewBox="0 0 24 24" 
      width="16" 
      height="16" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2"
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

export default function ManageAccount( {onClose} ) {
  const { user } = useSelector((state) => state.auth);
  // const [account, setAccount] = useState(null);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    contactNumber: "",
    aboutMe: "",
    // employeeNumber: "",
    // position: "",
    // departmentName: "",
    // roleName: "",
  });

  const [passwordForm, setPasswordForm] = useState({
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
  });
  const [language, setLanguage] = useState(
    localStorage.getItem("language") || "English" || "Tagalog"
  );

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [headEditing, setHeadEditing] = useState(false);
  const [aboutEditing, setAboutEditing] = useState(false);
  const [openPanels, setOpenPanels] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const { showToast } = useToast();

  const togglePanel = (id) => {
    setOpenPanels((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  const validateContactNumber = (contactNumber) => {
    const cleaned = contactNumber.replace(/[\s()-]/g, "");

    return /^\+?\d{10,15}$/.test(cleaned);
  };

  useEffect(() => {

    async function loadAccount() {
      if (!user?.userId){ return }
      try {
        setLoading(true);

        const result = await getUserById(user.userId);
      /* 
        console.log("Manage Account user:", result);
        console.log(token, user?.userId)
      */
        const accountData = result?.data ?? result;
      /* 
        console.log("Redux user:", user);
        console.log("Redux roleId:", user?.roleName);
    */
      // setAccount({
      //   ...accountData,
      //   roleName: user.roleName,
      // });
        // console.log("account data:", accountData);

        setForm({
          firstName: accountData.first_name ?? "",
          lastName: accountData.last_name ?? "",
          email: accountData.email ?? "",
          contactNumber: accountData.contact_number ?? "",
          employeeNumber: accountData.employee_number ?? "",
          position: accountData.position ?? "",
          departmentName: accountData.department_name ?? "",
          roleName: user.roleName ?? "",
          aboutMe: accountData.about_me ?? "",
        });
      } catch (error) {
        console.error(
          "Failed to load account:", error
        );
      } finally {
        setLoading(false);
      }
    }
    loadAccount();
  }, [user?.userId]);

  const handleSaveProfile = async () => {

    const trimmedEmail = email.trim();
    const trimmedContact = contact_number.trim();

    if (!validateEmail(trimmedEmail)) {
      showToast("Please enter a valid email address");
      return;
    }

    if (!validateContactNumber(trimmedContact)) {
      showToast("Please enter a valid contact number (10-15 digits)");
      return;
    }

      console.log("1. Save button triggered");
      console.log("User object:", user);
      // console.log("Account object:", account);

    if (!user?.userId) {
      console.error("Missing required data:", {
        userId: user?.userId,
        // account: !!account,
      });
      showToast("Unable to update, missing user data");
      return;
    }
      setSaving(true);
    try {
      const payload = {
        first_name: form.firstName,
        last_name: form.lastName,
        email: form.email,
        contact_number: form.contactNumber,
        about_me: form.aboutMe,
        // departmentId: account.departmentId,
        // employeeNumber: account.employeeNumber,
        // position: form.position,
        // roleName: account.roleName
      };

    const result = await updateUser(user.userId, payload);

    console.log("Account update response:", result);

    showToast("Profile updated");

    setHeadEditing(false);

  } catch (error) {
    console.error("Failed to update account:", error);

    showToast(error.message || "Failed to update profile");

  } finally {
    setSaving(false);
  }
};

const handleSaveAbout = async () => {
  if (!user?.userId) {
    showToast("User session is missing.");
    return;
  }

  setSaving(true);

  try {
    const payload = {
      aboutMe: form.aboutMe,
    };

    const result = await updateUser(user.userId, payload);

    console.log("About section updated:", result);
    showToast("About section updated successfully");
    setAboutEditing(false);
  } catch (error) {
    console.error("Failed to update About section:", error);
    showToast(error.message || "Failed to update About section");
  } finally {
    setSaving(false);
  }
};


  const validatePassword = (password) => {
    return (
      password.length >= 12 &&
      /[A-Z]/.test(password) &&
      /[a-z]/.test(password) &&
      /[0-9]/.test(password) &&
      /[^A-Za-z0-9]/.test(password)
    );
  };

const handlePasswordUpdate = async () => {

/*   if (!validatePassword(trimmedPassword)) {
    showToast("Please create password in line with the IT Policy for creating password");
    return;
  } */

  if (!user?.userId) {
    showToast("User session is missing");
    return;
  }

  if (!passwordForm.currentPassword) {
    showToast("Enter your current password");
    return;
  }

  if (!passwordForm.newPassword) {
    showToast("Enter a new password");
    return;
  }

  if (!passwordForm.confirmPassword) {
    showToast("Please confirm your new password");
    return;
  }

  if (
    passwordForm.newPassword !==
    passwordForm.confirmPassword
  ) {
    showToast("Passwords do not match");
     return;
  }

  if (passwordForm.currentPassword === passwordForm.newPassword) {
    showToast("New password must be different from your current password");
    return;
  }

  try {
    setSaving(true);

    await updateUserPassword(
      user.userId, 
      {
       currentPassword: passwordForm.currentPassword,
       newPassword: passwordForm.newPassword
      }
    );
    showToast("Password updated successfully");

    setPasswordForm({
      currentPassword: "", newPassword: "", confirmPassword: "",
    });

    setShowPassword(false);

    setOpenPanels((prev) => ({
      ...prev, "panel-password": false,
    }));

  } catch (error) {
    console.error("Password update failed:", error);

    showToast(error.message || "Password update failed");

  } finally {
    setSaving(false);
  }
};

const handleLanguageSave = () => {
  localStorage.setItem("language", language);

  showToast("Language preference saved");
};

return (
    <div className="add_edit-modal-overlay" onClick={saving ? undefined : onClose}>

      {/* <Navbar active="profile" /> */}
      <div
        className="manage-account-modal"
          onClick={e => e.stopPropagation()}
        >
          <button
            type="button"
            className="manage-account-close"
            onClick={onClose}
            aria-label="Close"
            disabled={saving}
          >
            &times;
          </button>
        <section className="account-panel">

          <div className="profile-head">
                <ProfilePhoto />

            <div className="profile-details">
              {headEditing ? (
                <div className="profile-edit-form">
                <div className='name-edit'>
                  <label className="personal-info-label">
                    First Name
                    <input className='name-data-box'
                      value={form.firstName}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          firstName: e.target.value,
                        })
                      }
                    />
                  </label>

                  <label className="personal-info-label">
                    Last Name
                    <input className='name-data-box'
                      value={form.lastName}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          lastName: e.target.value,
                        })
                      }
                    />
                  </label>
                </div>

                <div className='name-edit'>
               {/*<label>
                    Position
                    <input className='name-data-box'
                      value={form.position}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          position: e.target.value,
                        })
                      }
                    />
                  </label> */}
                  
                  <label className="personal-info-label">
                    Email
                    <input className='name-data-box'
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          email: e.target.value,
                        })
                      }
                    />
                  </label>
                {/*</div>

                <div className='name-edit'> */}
                  <label className="personal-info-label">
                    Contact Number
                    <input className='name-data-box'
                      value={form.contactNumber}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          contactNumber: e.target.value,
                        })
                      }
                    />
                  </label>
                </div>

                </div>
                ) : (
                  <>
                    <h1 className="profile-name">
                      {form.firstName} {form.lastName}
                    </h1>

                    <h3  className="profile-role">
                      {form.employeeNumber} - {form.roleName}
                    </h3>

                    <span className="profile-role">
                      {form.position} - {form.departmentName}
                    </span>
                    <p className="profile-contact">
                      <svg
                        viewBox="0 0 24 24"
                        width="16"
                        height="16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <rect
                          x="2"
                          y="4"
                          width="20"
                          height="16"
                          rx="2"
                        />
                        <path d="M2 6l10 7 10-7" />
                      </svg>
                      <span>{form.email}</span>
                    </p>
                    <p className="profile-contact">
                      <svg
                        viewBox="0 0 24 24"
                        width="16"
                        height="16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.4 2.1L8.1 9.7a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 0 2.1-.4c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.9 2.2z" />
                      </svg>
                      <span>{form.contactNumber}</span>
                    </p>
                  </>
                )}
            </div>
            <button 
              className="edit-btn" 
              id="edit-head" onClick={() => {
                if (headEditing) {
                  handleSaveProfile();
                } else {setHeadEditing(true);}
              }}
            disabled={saving}
            >
              <EditIcon />
              <span>{headEditing ? 'Done' : 'Edit'}</span>
            </button>
          </div>

          <div className="about-block">
            <h2>About</h2>
            <div className="about-head">
              {aboutEditing ? (

                <label>
                  Life's Motto or short Summary about yourself
                  <textarea
                    value={form.aboutMe}
                    onChange={(e) =>
                      setForm({...form, aboutMe: e.target.value})
                    }
                  />
                </label>
                ) : (
                  <p id="about-text">{form.aboutMe}</p> 
              )}
              <button 
                className="edit-btn" 
                id="edit-about"
                onClick={() => {
                  if (aboutEditing) {
                    handleSaveAbout();
                  } else {
                    setAboutEditing(true);
                  }
                }}
                 disabled={saving}
              >
              <EditIcon />
              <span>{aboutEditing ? 'Done' : 'Edit'}</span>
              </button>
            </div>
          </div>

          <div className="settings-grid">

            <div className="settings-card">
              <h3>
                <svg viewBox="0 0 24 24"
                  width="20" 
                  height="20" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="1.6"
                >
                  <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z" />
                </svg>
                Account Security
              </h3>

              <div className="settings-item">
                <button className="settings-row" 
                  aria-expanded={!!openPanels['panel-password']} 
                  onClick={() => togglePanel('panel-password')}
                >
                  <svg viewBox="0 0 24 24" 
                    width="18" 
                    height="18" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="1.6"
                  >
                    <rect x="4" y="10" width="16" height="10" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>
                  <span>Change Password</span>
                  <ChevronIcon />
                </button>
                <div className="settings-panel" 
                  hidden={!openPanels['panel-password']}>
                  {/* <button type="button"
                    className="hide-toggle" 
                    style={{ 
                      marginLeft: "280px", marginBottom: "0px", paddingBottom: "0px"
                    }}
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
                  </button> */}
                  <label style={{ display: "flex", flexDirection: "row", flexWrap: "wrap"}}>
                    Current Password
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
                    <input
                      className="field-input"                    
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter current password"
                      value={passwordForm.currentPassword}
                      onChange={(e) =>
                        setPasswordForm({
                          ...passwordForm,
                          currentPassword: e.target.value,
                        })
                      }
                  />
                  </label>

                  <label>
                    New Password
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter new password"
                      value={passwordForm.newPassword}
                      onChange={e =>
                        setPasswordForm({
                          ...passwordForm,
                          newPassword: e.target.value,
                        })
                      }
                    />
                  </label>

                  <label>
                    Confirm New Password
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Re-enter new password"
                      value={passwordForm.confirmPassword}
                      onChange={e =>
                        setPasswordForm({
                          ...passwordForm,
                          confirmPassword: e.target.value,
                        })
                      }
                    />
                  </label>

                  <button
                    className="panel-save"
                    type="button"
                    onClick={handlePasswordUpdate}
                    disabled={saving}
                  >
                    {saving ? "Updating..." : "Save Password"}
                  </button>
                </div>
              </div>

              <div className="settings-item">
                <button className="settings-row" 
                aria-expanded={!!openPanels['panel-devices']} 
                onClick={() => togglePanel('panel-devices')}>
                  <svg viewBox="0 0 24 24" 
                  width="18" height="18" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="1.6"
                  >
                    <rect x="3" y="4" 
                    width="18" 
                    height="12" 
                    rx="1" 
                    />
                    <path d="M2 20h20" />
                  </svg>
                  <span>Your Netrust Devices</span>
                  <ChevronIcon />
                </button>
                <div className="settings-panel" hidden={!openPanels['panel-devices']}>
                  <div className="device-row">
                    <div>
                      <p className="device-name">Laptop</p>
                      <p className="device-name">Mobile Phone</p>
                    </div>
                    <div>
                      <p className="device-meta">LPT0001</p>
                      <p className="device-meta">CP0001</p>
                    </div>
                    <div>
                      <p className="device-meta">LENOVO IdeaPad</p>
                      <p className="device-meta">Samsung Galaxy A06</p>
                    </div>
                    <div>
                      <p className="device-meta">SN: PF5W173V</p>
                      <p className="device-meta">IMEI: 351233871087963</p>
                    </div>
                    {/* <span className="device-tag">This device</span> */}
                  </div>

                  <div>
                    <div className="device-header">
                      <p>
                        <svg
                          viewBox="0 0 24 24"
                          width="18"
                          height="18"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect
                            x="6"
                            y="3"
                            width="12"
                            height="18"
                            rx="6"
                          />
                          <path d="M12 3v6" />
                          <path d="M12 6h.01" />
                        </svg>
                      </p>
                      
                      <p style={{marginLeft: "8px"}}>Other Accessories</p>

                    </div>
                    <div className="device-row">
                      <div>
                        <p className="device-name">Mouse</p>
                        <p className="device-name">Headset</p>
                      {/* <button className="panel-remove">Remove</button> */}
                      </div>
                      <div>
                        <p className="device-meta">MSE0001</p>
                        <p className="device-meta">HSE0001</p>
                      </div>
                      <div>
                        <p className="device-meta">Lenovo BT Wifi</p>
                        <p className="device-meta">Lenovo BTX HS</p>
                      </div>
                      <div>
                        <p className="device-meta">SN: AAA555</p>
                        <p className="device-meta">SN: BBB444</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="settings-item">
                <button 
                  className="settings-row" 
                  aria-expanded={!!openPanels['panel-history']} 
                  onClick={() => togglePanel('panel-history')}
                >
                  <svg 
                    viewBox="0 0 24 24" 
                    width="18" 
                    height="18" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="1.6"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 3" />
                  </svg>
                  <span>Login History</span>
                  <ChevronIcon />
                </button>
                <div className="settings-panel" hidden={!openPanels['panel-history']}>
                  <div className="history-row">
                    <span>Aug 6, 2026 — 9:14 AM</span><span>Chrome on Windows</span>
                  </div>
                  <div className="history-row">
                    <span>Aug 4, 2026 — 6:02 PM</span><span>Safari on iPhone</span>
                  </div>
                  <div className="history-row">
                    <span>Aug 1, 2026 — 8:47 AM</span><span>Chrome on Windows</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="settings-card">
              <h3>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" /></svg>
                Account Preferences
              </h3>
              <div className="settings-item">
                <button 
                  className="settings-row" 
                  aria-expanded={!!openPanels['panel-language']} 
                  onClick={() => togglePanel('panel-language')}
                >
                  <svg 
                    viewBox="0 0 24 24" 
                    width="18" 
                    height="18" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="1.6"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z" />
                  </svg>
                  <span>Language</span>
                  <ChevronIcon />
                </button>
                <div className="settings-panel" hidden={!openPanels['panel-language']}>
                  <label>Display Language
                    <select 
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                    >
                      <option className='language' value="English">English</option>
                      <option className='language' value="Filipino">Tagalog</option>
                      <option className='language' value="Cebuano">Cebuano</option>
                    </select>
                  </label>
                  <button 
                    className="panel-save" type="button" 
                    onClick={handleLanguageSave}
                    >
                      Save Language
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
