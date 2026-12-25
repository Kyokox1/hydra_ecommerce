import { demoProducts } from './demoProducts';

// ? Imita las respuestas del back-end en Laravel (routes/api.php) y guarda
// ? usuarios y pedidos en el localStorage del navegador
const STORAGE_KEY = 'hydra-demo';

const read = () => {
	try {
		const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
		return { users: [], orders: [], ...saved };
	} catch {
		return { users: [], orders: [] };
	}
};

const write = (db) => localStorage.setItem(STORAGE_KEY, JSON.stringify(db));

const respond = (data, status = 200) => ({
	ok: status < 400,
	status,
	json: async () => data
});

// ? La contraseña nunca se guarda en texto plano
const hashPassword = async (email, password) => {
	const bytes = new TextEncoder().encode(`${email}:${password}`);
	const hash = await crypto.subtle.digest('SHA-256', bytes);
	return [...new Uint8Array(hash)]
		.map((byte) => byte.toString(16).padStart(2, '0'))
		.join('');
};

const publicUser = ({ id, name, email }) => ({ id, name, email });

const session = (user) =>
	respond({
		status: 'success',
		user: publicUser(user),
		type_token: 'Bearer',
		token: `demo-${user.id}`
	});

const userFromToken = (db, options) => {
	const token = options.headers?.Authorization?.replace('Bearer ', '');
	return db.users.find(({ id }) => `demo-${id}` === token);
};

const signup = async (db, { name, email, password }) => {
	if (db.users.some((user) => user.email === email))
		return respond({ message: 'El email ya esta registrado' }, 422);

	const user = {
		id: db.users.length + 1,
		name,
		email,
		password: await hashPassword(email, password)
	};
	write({ ...db, users: [...db.users, user] });
	return session(user);
};

const login = async (db, { email, password }) => {
	const hash = await hashPassword(email, password);
	const user = db.users.find(
		(user) => user.email === email && user.password === hash
	);
	return user ? session(user) : respond({ message: 'No Autorizado' }, 401);
};

const searchProducts = (params) => {
	const column = params.get('column');
	const search = params.get('search').trim().toLowerCase();

	return demoProducts.filter((product) =>
		column === 'category_id'
			? `${product.category_id}` === search
			: `${product[column]}`.toLowerCase().includes(search)
	);
};

const registerOrder = (db, user, { products }) => {
	const order = {
		id: db.orders.length + 1,
		user_id: user.id,
		num_sale: `B1929${db.orders.length + 1}`,
		date_sale: new Date().toISOString(),
		products: products.map(({ product_id: id, quantity, total }) => ({
			...demoProducts.find((product) => product.id === id),
			pivot: { quantity_products: quantity, total }
		}))
	};
	write({ ...db, orders: [...db.orders, order] });
	return respond(
		{
			status: 'success',
			message: 'Compra realizada con exito',
			compra: order
		},
		201
	);
};

export const demoFetch = async (path, options = {}) => {
	const { pathname, searchParams } = new URL(path, window.location.origin);
	const route = `${options.method ?? 'GET'} ${pathname}`;
	const body = options.body ? JSON.parse(options.body) : {};
	const db = read();

	if (route === 'POST /api/auth/signup') return signup(db, body);
	if (route === 'POST /api/auth/login') return login(db, body);
	if (route === 'GET /api/products') return respond(demoProducts);
	if (route === 'GET /api/products/search')
		return respond(searchProducts(searchParams));

	if (route.startsWith('GET /api/products/')) {
		const id = Number(pathname.split('/').pop());
		const product = demoProducts.find((product) => product.id === id);
		return product
			? respond(product)
			: respond({ message: 'Producto no encontrado' }, 404);
	}

	if (route === 'POST /api/logout') return respond({ status: 'success' });

	const user = userFromToken(db, options);
	if (!user) return respond({ message: 'Unauthenticated.' }, 401);

	if (route === 'GET /api/refresh_user')
		return respond({ status: 'success', user: [publicUser(user)] });
	if (route === 'GET /api/mis-ordenes')
		return respond(db.orders.filter((order) => order.user_id === user.id));
	if (route === 'POST /api/venta-client')
		return registerOrder(db, user, body);

	return respond({ message: 'Not Found' }, 404);
};
