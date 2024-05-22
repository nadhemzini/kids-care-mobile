import axios from 'axios';
import api from '../constants/ngrok';

const axiosInstance = axios.create({
    baseURL: `${api}/api/parent/`,
});

const addClaim = (object, AuthorizationToken) =>
    axiosInstance.post(`addreclamation`, object, {
        headers: {
            Authorization: 'Bearer ' + AuthorizationToken,
        },
    });
export {
    addClaim,
}