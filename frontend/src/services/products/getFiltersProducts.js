import { apiFetch } from '~/services/api';

export const getFiltersProducts = async ({ search = '', name = 'name' }) => {
	try {
		const options = {
			method: 'GET',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json'
			}
		};

		const response = await apiFetch(
			`/api/products/search?search=${encodeURIComponent(
				search
			)}&column=${name}`,
			options
		);
		const data = await response.json();
		return data;
	} catch (error) {
		console.log(error);
	}
};
