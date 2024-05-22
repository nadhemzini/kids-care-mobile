import axios, { Axios } from "axios";
const API_BASE_URL = "https://a56e-102-158-166-22.ngrok-free.app/api/";



async function fetchPosts() {
    try {
        const response = await axios.get(`${API_BASE_URL}posts`);
        if (!response.ok) {
            throw new Error('Failed to fetch posts');
        }
        const data = await response.json();
        console.log(data);
        return data;
    } catch (error) {
        console.error('Error fetching posts:', error);
        throw error;
    }
}

export { fetchPosts };