import { PayPalButtons } from '@paypal/react-paypal-js';
import { useToast } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { useUserAuth } from '~/hooks/useUserAuth';
import { useCompleteOrder } from '~/hooks/useCompleteOrder';

export const PaypalCheckoutButton = ({ amount, products }) => {
	const { isUserAuthenticated } = useUserAuth();
	const { completeOrder } = useCompleteOrder({ products });
	const toast = useToast();
	const navigate = useNavigate();

	const sendOrder = (name, data) => {
		if (data.status === 'COMPLETED') return completeOrder(name);
	};

	const handleCancel = (data) => {
		toast({
			description: `Transacción cancelada`,
			status: 'warning'
		});
		console.log(data);
	};

	const handleError = (error) => {
		toast({
			description: `Hubo un error, intentelo más tarde`,
			status: 'error'
		});
		console.error(error);
	};

	const handleClick = () => {
		if (!isUserAuthenticated) navigate('/login');
	};

	return (
		<PayPalButtons
			style={{
				layout: 'vertical',
				color: 'gold'
			}}
			createOrder={(data, actions) => {
				return actions.order.create({
					purchase_units: [
						{
							amount: {
								value: `${amount}`
							}
						}
					]
				});
			}}
			onApprove={(data, actions) => {
				return actions.order.capture().then((details) => {
					const name = details.payer.name.given_name;
					return sendOrder(name, details);
				});
			}}
			onError={handleError}
			onCancel={handleCancel}
			onClick={handleClick}
		/>
	);
};
