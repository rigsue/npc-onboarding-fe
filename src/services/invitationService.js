import { apiRequest } from "./apiService";

export async function completeUserInvite(token, newPassword) {
    const response = await apiRequest("user-invite/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword }),
    });
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Account Setup failed");
    }
    return data;
}

// Resend invitation - Super Admin
export async function resendUserInvite(userId) {
    const response = await apiRequest(
        `/user-invite/resend/${userId}`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            }
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Unable to resend invitation."
        );
    }

    return data;
}