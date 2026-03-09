import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8080'
});

export const getHospitais = () => api.get('/hospital');
export const createHospital = (data) => api.post('/hospital', data);
export const updateHospital = (id, data) => api.put(`/hospital/${id}`, data);
export const deleteHospital = (id) => api.delete(`/hospital/${id}`);