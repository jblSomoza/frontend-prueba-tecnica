import api from "../api";

export const getItems = async () => {
    try {
        const response = await api.get('/items');
        return response.data;
    } catch (error) {
        console.log('Error fetching items:', error);
    }
}