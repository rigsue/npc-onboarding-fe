import { apiRequest } from "./apiService";

async function handleResponse(response, fallbackMessage) {
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || fallbackMessage);
    }
    return data;
}

// Retrieve authenticated user's learning material progress
export async function getMyMaterialProgress() {
    const response = await apiRequest("/user-mat-progress/me");

    return handleResponse(
        response, "Failed to retrieve your material progress"
    );
}
