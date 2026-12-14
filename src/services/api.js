import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:3001', timeout: 5000 });

export const getEvents = async () => (await api.get('/events')).data;
export const createEvent = async (event) => (await api.post('/events', event)).data;
export const updateEvent = async (id, event) => (await api.put(`/events/${id}`, event)).data;
export const deleteEvent = async (id) => (await api.delete(`/events/${id}`)).data;
export const getParticipants = async () => (await api.get('/participants')).data;
export const createParticipant = async (participant) => (await api.post('/participants', participant)).data;
export const enrollParticipant = async (id, eventId) => (await api.patch(`/participants/${id}`, { eventId })).data;
export default api;
