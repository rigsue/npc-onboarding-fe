import { store } from  "../redux/store.js";
import { updateToken, logout } from "../redux/auth/authSlice.js";
// import { refreshToken } from "./authServices.js";

const API_URL = import.meta.env.VITE_NPC_ONBOARDING_PLATFORM;

const API_ORIGIN = new URL(API_URL).origin;

let refreshPromise = null;

async function refreshToken() {
    const response = await fetch(
        `${API_URL}/user-session/refresh`,
        {
            method: "POST",
            credentials: "include",
        }
    );
    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Session refreshed failed"
        );
    }
    return data;
}

async function getNewAccessToken() {
    if (!refreshPromise) {
        refreshPromise = (async () => {
            try {
                const data = await refreshToken();

                if (!data.token) {
                    throw new Error("No access token returned");
                }
                store.dispatch(updateToken(data.token));

                return data.token;

            } catch (error) {
                // clear auth for invalid session 
                if (
                    error.status === 401 || error.status === 403
                ) {
                    store.dispatch(logout());
                }
                throw error;

            } finally {
                refreshPromise = null;
            }
        })();
    }
    return refreshPromise;
}


export async function apiRequest(endpoint, options = {}) {

// construct / validate url request 
    const url = new URL(
        endpoint, API_URL.replace(/\/+$/, "") + "/"
    );

    const isTrustedApi = url.origin === API_ORIGIN;

        // dont refresh auth endpoints 
    const isAuthEndpoint = 
        url.pathname.startsWith("/auth/") ||
        url.pathname == "/user-session/refresh" ||
        url.pathname === "/user-invite/complete";

// JWT only on backend 
    const makeRequest = (token) => {

        const headers = new Headers(options.headers || {});

        if (isTrustedApi && token) {
            headers.set("Authorization", `Bearer ${token}`);

        } else {
            headers.delete("Authorization");
        }
        return fetch(url.toString(), {
            ...options,
            headers,
            credentials: isTrustedApi ? "include" : "omit",
        });
    };

    const currentToken = store.getState().auth.token;

    // First request 
    let response = await makeRequest(currentToken);

    if (
        response.status !== 401 || !isTrustedApi || isAuthEndpoint
    ) {
        return response;
    }

    // if refreshed token exist, reuse instead of refresh again
    const latestToken = store.getState().auth.token;

    const newToken = 
        latestToken && latestToken !== currentToken 
        ? latestToken
        : await getNewAccessToken();

    return makeRequest(newToken);
}