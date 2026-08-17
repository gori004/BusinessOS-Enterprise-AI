import api from "./api";


export const getDashboard = async () => {

    const response =
        await api.get("/dashboard");

    return response.data;

};


export const getRecentActivities = async () => {

    const response =
        await api.get(
            "/dashboard/recent-activities"
        );

    return response.data;

};