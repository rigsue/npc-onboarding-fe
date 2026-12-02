import { apiRequest } from "./apiService";

// Shared response handler
async function handleResponse(response) {
    const data = await response.json();

    if (!response.ok) {
        console.error("API Error Response:", data);
        throw new Error(
            data.message || "An error occurred while processing the request."
        );
    }
    return data;
}

// Create a new assessment attempt
export async function createExamAttempt(examId) {
    const response = await apiRequest("/exam-attempt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ examId }),
    });
    return handleResponse(response);
}

// Save an individual answer
export async function createExamAttemptAnswer(answerData) {
    const response = await apiRequest("/exam-attempt-ans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answerData),
    });

    return handleResponse(response);
}

// Retrieve attempts by user progress
export async function getExamAttemptsByUserProgress(userProgressId) {
    const response = await apiRequest(
        `/exam-attempt/progress/${userProgressId}`
    );
    return handleResponse(response);
}

// Update an attempt's status (Admin/Super Admin)
export async function updateExamAttemptStatus(attemptId, status) {
    const response = await apiRequest(
        `/exam-attempt/${attemptId}/stats`,
        {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status }),
        }
    );
    return handleResponse(response);
}

// Close an active attempt (authenticated owner)
export async function closeExamAttempt(attemptId) {
    const response = await fetch(
        `/exam-attempt/${attemptId}/close`,
        {
            method: "PATCH",
            headers: { "Content-Type": "application/json" }
        }
    );
    return handleResponse(response);
}
