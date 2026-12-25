import { apiFetch } from '~/services/api';

export const getSingleProduct = async ({ id = '1' }) => {
	try {
		const options = {
			method: 'GET',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json'
			}
		};

		const response = await apiFetch(`/api/products/${id}`, options);
		const data = await response.json();
		return data;
	} catch (error) {
		console.log(error);
	}
};
