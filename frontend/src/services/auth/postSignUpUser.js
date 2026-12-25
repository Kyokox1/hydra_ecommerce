import { apiFetch } from '~/services/api';

export const postSignUpUser = async ({
	name,
	email,
	password,
	confirmPassword
}) => {
	try {
		const options = {
			method: 'POST',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({
				name,
				email,
				password,
				password_confirmation: confirmPassword,
				device_name: 'iphone'
			})
		};

		const response = await apiFetch('/api/auth/signup', options);
		const data = await response.json();
		return data;
	} catch (error) {
		console.log(error);
	}
};
