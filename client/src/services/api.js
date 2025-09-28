import axios from 'axios';

const api = axios.create({
  baseURL: '' // empty to use package.json proxy or full URL 'http://localhost:5000'
});
export default api;
