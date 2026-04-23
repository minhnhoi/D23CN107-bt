import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001',
  timeout: 3000
});

const fetchLocalCollection = async (collectionName) => {
  const response = await fetch('/database.json');

  if (!response.ok) {
    throw new Error('Cannot load local database file.');
  }

  const data = await response.json();
  return data[collectionName] ?? [];
};

export const fetchCollection = async (collectionName) => {
  try {
    const response = await api.get(`/${collectionName}`);
    return response.data;
  } catch (error) {
    return fetchLocalCollection(collectionName);
  }
};

export default api;
