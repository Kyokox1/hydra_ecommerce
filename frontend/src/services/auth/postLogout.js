import { apiFetch } from '~/services/api';

export const postLogoutUser = async ({ jwt }) => {
	try {
		const options = {
			method: 'POST',
			headers: {
				Authorization: `Bearer ${jwt}`,
				Accept: 'application/json',
				'Content-Type': 'application/json'
			}
		};

		const response = await apiFetch('/api/logout', options);
		const data = await response.json();
		return data;
	} catch (error) {
		console.log(error);
	}
};
