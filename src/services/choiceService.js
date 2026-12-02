import { apiRequest } from "./apiService";

/* async function handleResponse(response, fallbackMessage) {
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || fallbackMessage);
    }
    return data;
} */

// Retrieve all choices
export async function getAllChoices() {
    const response = await apiRequest("/choice/get-choice");

    const result = await response.json();

    if(!response.ok) {
        throw new Error(result.message || "Failed to get choices");
    }
    return result;
}

// Retrieve choices belonging to a specific question
export async function getChoicesByQuestion(questionId) {
    const response = await apiRequest(`/choice/question/${questionId}`);

    const result = await response.json();

    if(!response.ok) {
        throw new Error(result.message || "Failed to get choice by question");
    }
    return result;
}

// Retrieve one choice by ID
export async function getChoiceById(choiceId) {
    const response = await apiRequest(`/choice/${choiceId}`);

    const result = await response.json();

    if(!response.ok) {
        throw new Error(result.message || "Failed to get choice by choiceID");
    }
    return result;
}

// Create a choice
export async function createChoice(choiceData) {
    const response = await apiRequest("/choice/create-choices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(choiceData),
    });
    const result = response.json();

    if(!response.ok) {
        throw new Error(result.message || "Failed to create choices")
    }
    return result;
}

// Update a choice
export async function updateChoice(choiceId, choiceData) {
    const response = await apiRequest(`/choice/${choiceId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(choiceData),
    });
    const result = response.json();

    if(!response.ok) {
        throw new Error(result.message || "Unable to update choice via choiceId")
    }
    return result;
}

// Activate or deactivate a choice
export async function updateChoiceStatus(choiceId, isActive) {
    const response = await fetch(`/choice/${choiceId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive }),
    });
    const result = response.json();

    if(!response.ok) {
        throw new Error(result.message || "failed to activate / deactivate")
    }
    return result;
}
