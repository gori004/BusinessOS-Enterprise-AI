import { createSlice } from "@reduxjs/toolkit";

const getStoredUser = () => {
    try {
        const user = localStorage.getItem("user");
        return user ? JSON.parse(user) : null;
    } catch (error) {
        return null;
    }
};

const authSlice = createSlice({
    name: "auth",

    initialState: {
        token: localStorage.getItem("token") || null,
        user: getStoredUser()
    },

    reducers: {
        loginSuccess: (state, action) => {

            state.token = action.payload.token;
            state.user = action.payload.user;

            localStorage.setItem(
                "token",
                action.payload.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(action.payload.user)
            );
        },

        logout: (state) => {

            state.token = null;
            state.user = null;

            localStorage.removeItem("token");
            localStorage.removeItem("user");
        }
    }
});

export const {
    loginSuccess,
    logout
} = authSlice.actions;

export default authSlice.reducer;