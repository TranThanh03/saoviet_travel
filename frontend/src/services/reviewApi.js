import axiosInstance from "utils/axiosInstance";

const ReviewApi = {
    getAll: (id) => {
        return axiosInstance.get(`/api/v1/reviews/${id}`);
    },

    create: (bookingId, data) => {
        return axiosInstance.post(`/api/v1/reviews/${bookingId}`, data);
    },

    delete: (id) => {
        return axiosInstance.delete(`/api/v1/reviews/${id}`);
    },

    check: (bookingId) => {
        return axiosInstance.get(`/api/v1/reviews/${bookingId}/check`);
    }
};

export default ReviewApi;