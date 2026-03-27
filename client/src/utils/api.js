import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL
});

export const fetchProfile = (username) => API.get(`/profile/${username}`);
export const fetchCached = (username) => API.get(`/profile/${username}/cached`);
export const compareProfiles = (u1, u2) => API.get(`/profile/compare?u1=${u1}&u2=${u2}`);
