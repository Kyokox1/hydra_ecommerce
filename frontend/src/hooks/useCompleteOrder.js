import { useToast } from '@chakra-ui/react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useUserAuth } from '~/hooks/useUserAuth';
import { PATHS } from '~/constans/pathsRoutes';
import { removeAllProducts } from '~/features/products/productsCartSlice';
import {
	extractInfoResgisterProducts,
	postRegisterOrder
} from '~/services/orders';

// ? Registra el pedido, vacía el carrito y muestra la página de éxito
export const useCompleteOrder = ({ products }) => {
	const { isUserAuthenticated, jwt } = useUserAuth();
	const toast = useToast();
	const navigate = useNavigate();
	const dispatch = useDispatch();

	const completeOrder = async (name) => {
		if (!isUserAuthenticated) return navigate(PATHS.LOGIN);

		const response = await postRegisterOrder({
			purchaseOrder: extractInfoResgisterProducts(products),
			jwt
		});

		if (response?.status !== 'success') {
			toast({
				description: 'No se pudo registrar el pedido',
				status: 'error'
			});
			return;
		}

		navigate(PATHS.SUCCESS);
		dispatch(removeAllProducts());
		toast({
			description: `Transacción completada por ${name}`,
			status: 'success',
			duration: 8000
		});
	};

	return { completeOrder };
};
