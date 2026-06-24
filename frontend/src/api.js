import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

export const getEmployees = () => api.get('/employees');
export const createEmployee = (name) => api.post('/employees', { name });
export const updateEmployee = (id, name) => api.put(`/employees/${id}`, { name });
export const deleteEmployee = (id) => api.delete(`/employees/${id}`);

export default api;
