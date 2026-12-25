import { apiFetch } from '~/services/api';

export const getProducts = async () => {
	try {
		const options = {
			method: 'GET',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json'
			}
		};

		const response = await apiFetch('/api/products', options);
		const data = await response.json();
		return data;
	} catch (error) {
		console.log(error);
	}
};
