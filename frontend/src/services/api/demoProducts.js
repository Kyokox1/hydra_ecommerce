const CATEGORIES = { 1: 'chocolate', 2: 'canela', 3: 'vainilla', 4: 'cafe' };

// ? [category_id, name, price, cost, stock]
const PRODUCTS = [
	[1, 'Crema de Whisky Chocolate 750cc', 12800, 10400, 15],
	[2, 'Crema de Whisky Canela 750cc', 12000, 9600, 12],
	[3, 'Crema de Whisky Vainilla 750cc', 12000, 10000, 10],
	[4, 'Crema de Whisky Café 750cc', 13200, 10800, 14],
	[1, 'Crema de Whisky Chocolate 1000cc', 16400, 14000, 8],
	[2, 'Crema de Whisky Canela 1000cc', 15600, 13200, 9],
	[3, 'Crema de Whisky Vainilla 1000cc', 15600, 13600, 7],
	[4, 'Crema de Whisky Café 1000cc', 16800, 14400, 6],
	[1, 'Crema de Whisky Chocolate 700cc', 11600, 9200, 18],
	[2, 'Crema de Whisky Canela 700cc', 10800, 8400, 16],
	[3, 'Crema de Whisky Vainilla 700cc', 10800, 8800, 11],
	[4, 'Crema de Whisky Café 700cc', 12000, 9600, 13]
];

export const demoProducts = PRODUCTS.map(
	([categoryId, name, price, cost, stock], i) => ({
		id: i + 1,
		category_id: categoryId,
		code: `${1101 + i}`,
		name,
		description: `Licor cremoso a base de whisky con sabor a ${CATEGORIES[categoryId]}. Se sirve frío, solo o con hielo. Producto de ejemplo para la demo.`,
		price,
		cost,
		stock,
		category: { id: categoryId, name: CATEGORIES[categoryId] }
	})
);
