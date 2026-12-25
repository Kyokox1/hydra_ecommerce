import { apiFetch } from '~/services/api';

export const getProductsHistory = async ({ jwt }) => {
	try {
		const options = {
			method: 'GET',
			headers: {
				Authorization: `Bearer ${jwt}`,
				Accept: 'application/json',
				'Content-Type': 'application/json'
			}
		};

		const response = await apiFetch('/api/mis-ordenes', options);
		const data = await response.json();
		return data;
	} catch (error) {
		console.log(error);
	}
};
