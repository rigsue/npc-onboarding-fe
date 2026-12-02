import { apiRequest } from "./apiService";

export async function getRoles() {
  const response = await apiRequest("/role/get-roles");

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch roles");
  }
  return data;
}

// GET current user role
export async function getRoleById(roleId) {
  const response = await apiRequest(`/role/${roleId}/role`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch user");
  }
  return data;
}