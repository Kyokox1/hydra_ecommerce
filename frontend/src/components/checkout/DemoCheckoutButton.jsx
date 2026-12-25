import { Stack, Text } from '@chakra-ui/react';
import { ButtonOrange } from '~/components/home/ButtonOrange';
import { useCompleteOrder } from '~/hooks/useCompleteOrder';

export const DemoCheckoutButton = ({ products }) => {
	const { completeOrder } = useCompleteOrder({ products });

	return (
		<Stack gap='10px' align={{ base: 'center', lg: 'flex-end' }}>
			<Text>Esta es una demo: no se realiza ningún cobro.</Text>
			<ButtonOrange
				onClick={() => completeOrder('la demo')}
				color='black'
				p='18px 35px'
			>
				SIMULAR PAGO
			</ButtonOrange>
		</Stack>
	);
};
