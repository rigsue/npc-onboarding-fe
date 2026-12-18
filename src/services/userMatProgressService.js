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

export async function createUserMatProgress(learnMatId) {
    const response = await apiRequest("/user-mat-progress",
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ learnMatId })
        }
    );
    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.message || "Failed to initialize material progress"
        );
    }
    return result;
}