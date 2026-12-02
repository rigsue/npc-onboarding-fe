import { apiRequest } from "./apiService";

async function handleResponse(response, fallbackMessage) {
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || fallbackMessage);
    }
    return data;
}

// Retrieve all questions
export async function getAllQuestions() {
    const response = await apiRequest("/question/get-question");

    return handleResponse(response, "Failed to fetch questions");
}

// Retrieve questions belonging to a specific exam
export async function getQuestionsByExam(examId) {
    const response = await apiRequest(`/question/exam/${examId}`);

    return handleResponse(response, "Failed to fetch exam questions");
}

// Retrieve one question by ID
export async function getQuestionById(questionId) {
    const response = await  apiRequest(`/question/${questionId}`);

    return handleResponse(response, "Failed to fetch question");
}

// Create a question
export async function createQuestion(questionData) {
    const response = await apiRequest("/question/create-question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(questionData),
    });
    return handleResponse(response, "Failed to create question");
}

// Update a question
export async function updateQuestion(questionId, questionData) {
    const response = await apiRequest(`/question/${questionId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(questionData),
    });
    return handleResponse(response, "Failed to update question");
}

// Activate or deactivate a question
export async function updateQuestionStatus(questionId, isActive) {
    const response = await apiRequest(`/question/${questionId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive }),
    });
    return handleResponse(response, "Failed to update question status");
}
