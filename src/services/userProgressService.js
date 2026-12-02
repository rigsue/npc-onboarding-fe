import { apiRequest } from "./apiService";

export async function getMyUserProgress() {
    const response = await apiRequest("/user-progress/me");

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to retrieve progress");
    }
    return data;
}