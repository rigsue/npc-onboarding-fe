import { apiRequest } from "./apiService";

// Create department
export async function createDept(department) {
    const response = await apiRequest("/department/create-department", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(department)
    });
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to create department")
    }
    return result;
}

//  Get All departments
export async function getDepartments() {
    const response = await apiRequest("/department/get-departments");

    const result = await response.json();

    if(!response.ok) {
        throw new Error(result.message || "Failed to retrieve departments")
    }
    return result;
}

// Get department by id
export async function getDeptById(departmentId) {
    const response = await apiRequest(`/department/${departmentId}`);

    const result = await response.json();

    if(!response.ok) {
        throw new Error(result.message || "Failed to retrieve a department")
    }
    return result;
}

// Get Active departments 
export async function getActiveDepartment() {
    const response = await apiRequest("/department/get-active-departments")

    const result = await response.json();

    if(!response.ok) {
        throw new Error(result.message || "Failed to get active departments")
    }
    return result;
}

// Update Department
export async function updateDept(departmentId, department) {
    const response = await apiRequest(`/department/${departmentId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(department)
    });
    const result = await response.json();

    if(!response.ok) {
        throw new Error(result.message || "Failed to update department")
    }
    return result;
}

// Deactivate department
export async function deactivateDept(departmentId) {
    const response = await apiRequest(`/department/${departmentId}/deactivate`, {
        method: "PATCH"
    });
    const result = await response.json();

    if(!response.ok) {
        throw new Error(result.message || "Failed to deactivate a department")
    }
    return result;
}

// Activate department
export async function activateDept(departmentId) {
    const response = await apiRequest(`/department/${departmentId}/activate`, {
        method: "PATCH"
    });
    const result = response.json();

    if(!response.ok) {
        throw new Error(result.message || "Failed to activate department")
    }
    return result;
}

// Get users under department
export async function getDeptUsers(departmentId) {
    const response = await apiRequest(`/department/${departmentId}/users`);

    const result = await response.json();

    if(!response.ok) {
        throw new Error(result.message || "Failed to retrieve users from dept")
    }
    return result;
}