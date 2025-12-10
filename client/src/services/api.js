import axios from 'axios';

const api = axios.create({
    baseURL: '/api', // Proxied to localhost:3001 in vite.config
});

export const getContacts = async () => {
    const response = await api.get('/contacts');
    return response.data;
};

export const createContact = async (data) => {
    const response = await api.post('/contacts', { properties: data });
    return response.data;
};

export const getDealsForContact = async (contactId) => {
    const response = await api.get(`/contacts/${contactId}/deals`);
    return response.data;
};

export const createDeal = async (contactId, dealData) => {
    const payload = {
        contactId,
        dealProperties: {
            dealname: dealData.dealname,
            amount: dealData.amount,
            dealstage: dealData.dealstage,
            pipeline: 'default' // Default pipeline
        }
    };
    const response = await api.post('/deals', payload);
    return response.data;
};

export const generateAIContent = async (prompt, context) => {
    const response = await api.post('/ai/generate', { prompt, context });
    return response.data;
};
