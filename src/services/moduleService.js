import { apiRequest } from "./apiService";

export async function getModules() {
    const response = await apiRequest("/module/get-modules");

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to fetch learning modules");
    }
    return data;
}

export async function createModule(moduleData) {
    const response = await apiRequest("/module/create-module", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(moduleData),
    });
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to create learn mod");
    }
    return data;
}

export async function updateModule(learnModId, moduleData) {
    const response = await apiRequest(`/module/${learnModId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(moduleData),
    });
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to update module");
    }
    return data;
}

export async function updateModuleStatus(learnModId, isActive) {
    const response = await apiRequest(`/module/${learnModId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to update mod stat");
    }
    return data;
}