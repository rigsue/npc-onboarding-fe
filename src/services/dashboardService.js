import { apiRequest } from "./apiService";

export async function getUsers() {
    const result = await apiRequest("/user/get-users");

    return result?.data ?? [];
}

export async function getModules() {
    const result = await apiRequest("/module/get-modules");

    return result?.data ?? [];
}

export async function getUserProgress() {
    const result = await apiRequest(
        "/user-progress/get-user-progress"
    );
    return result?.data ?? [];
}

export async function getExams() {
    const result = await apiRequest("/exam/get-exams");

    return result?.data ?? [];
}

export async function getExamAttempts() {
    const result = await apiRequest(
        "/exam-attempt/get-all-ex-att"
    );
    return result?.data ?? [];
}

export async function getAdminDashboardData() {
    const [
        users, modules, userProgress, exams, examAttempts,
    ] = await Promise.all([
        getUsers(),
        getModules(),
        getUserProgress(),
        getExams(),
        getExamAttempts(),
    ]);
    return {
        users, modules, userProgress, exams, examAttempts,
    };
}