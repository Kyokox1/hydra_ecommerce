import { demoFetch } from './demoApi';

// ? URL del back-end en Laravel, por ejemplo http://127.0.0.1:8000
const API_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, '');

// ? Sin back-end configurado, la tienda funciona en modo demo
export const IS_DEMO = !API_URL;

export const apiFetch = (path, options) =>
	IS_DEMO ? demoFetch(path, options) : fetch(`${API_URL}${path}`, options);
