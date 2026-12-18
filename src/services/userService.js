import { apiRequest } from "./apiService";

//  -   -   CREATE USER -   -
export async function registerUser(userData) {
  const response = await apiRequest("/user/create-user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });

  const data = await response.json();

  if (!response.ok) {
    console.error("Create user API error", {
      status: response.status,
      response: data,
      submittedData: userData,
    });
    throw new Error(data.message || "User registration failed");
  }
  return data;
}

//  -   -   GET USERS   -   -
export async function getUsers() {
  const response = await apiRequest("/user/get-users");

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch users");
  }
  return data;
}

// GET SINGLE USER
export async function getUserById(userId) {
  const response = await apiRequest(`/user/${userId}/get-user`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch user");
  }
  return data;
}

// UPDATE USER
export async function updateUser(userId, userData) {
  const response = await apiRequest(`/user/${userId}/update-user`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    }
  );
  const data = await response.json();

  if (!response.ok) {
    console.error("Update user API error:", data);

    throw new Error(data.message || "User update failed");
  }
  return data;
/*   if (!response.ok) {
    const errorData = await response.json();
    console.error("Update user API error:", errorData);
    throw new Error(errorData.message || "User update failed");
} */
}

// UPDATE USER PASSWORD
export async function updateUserPassword(userId, payload) {
  const response = await apiRequest(`/user/${userId}/password`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Password update failed");
  }
  return data;
}

// DEACTIVATE USER
export async function deactivateUser(userId) {
  const response = await apiRequest(`/user/${userId}/deactivate`,
    { method: "PATCH" }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to deactivate user");
  }
  return data;
}

// ACTIVATE USER
export async function activateUser(userId) {
  const response = await apiRequest(`/user/${userId}/activate`,
    { method: "PATCH" }
  );
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to activate user");
  }
  return data;
}