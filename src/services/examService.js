import { apiRequest } from "./apiService";

// Shared response handler 
async function handleResponse(response, fallbackMessage) {
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(data.message || fallbackMessage);
    }
    return data;
}

// Get all exams
export async function getExam() {
    const response = await apiRequest("/exam/get-exams");

    return handleResponse(response, "Failed to fetch all exams");
}

// Get Exam By Module
export async function getExamByMod(learnModId) {
    const response = await apiRequest(`/exam/module/${learnModId}`);

    return handleResponse(response, "Failed to fetch exam by module");
}

// Get Exam By ID
export async function getExamById(examId) {
    const response = await apiRequest(`/exam/${examId}/get-exam`);

    return handleResponse(response, "Failed to fetch exam By ID");
}

// Create Exams
export async function createExam(examData) {
    const response = await apiRequest("/exam/create-exam", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(examData),
    });
    return handleResponse(response, "Failed to create assessent");
}

// Update Exam Details
export async function updateExam(examId, examData) {
    const response = await apiRequest(`/exam/${examId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(examData),
    });
    return (response, "Failed to update assessment");
}

// Update Exam Status
export async function updateExamStatus(examId, isActive) {
    const response = await apiRequest(`/exam/${examId}/stats`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive }),
    });
    return (response, "Failed to update assessment status");
}
