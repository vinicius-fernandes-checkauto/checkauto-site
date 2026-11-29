export type CartItem = {
	plate: string;
	planId: string;
};

const CART_KEY = "checkauto:cart";
const emptyCart: CartItem[] = [];
const listeners = new Set<() => void>();
let cache: { raw: string | null; items: CartItem[] } = {
	raw: null,
	items: emptyCart,
};

function isCartItem(value: unknown): value is CartItem {
	if (!value || typeof value !== "object") return false;
	const item = value as Partial<CartItem>;
	return typeof item.plate === "string" && typeof item.planId === "string";
}

function parseCart(raw: string) {
	try {
		const value: unknown = JSON.parse(raw);
		return Array.isArray(value) ? value.filter(isCartItem) : emptyCart;
	} catch {
		return emptyCart;
	}
}

export function getCart(): CartItem[] {
	let raw: string | null;
	try {
		raw = sessionStorage.getItem(CART_KEY);
	} catch {
		return cache.items;
	}
	if (raw !== cache.raw) {
		cache = { raw, items: raw ? parseCart(raw) : emptyCart };
	}
	return cache.items;
}

export const getServerCart = () => emptyCart;

export function setCart(items: CartItem[]) {
	const raw = JSON.stringify(items);
	try {
		sessionStorage.setItem(CART_KEY, raw);
	} catch {}
	cache = { raw, items };
	for (const listener of listeners) listener();
}

export function addToCart(item: CartItem) {
	setCart([...getCart().filter((entry) => entry.plate !== item.plate), item]);
}

export function clearCart() {
	setCart(emptyCart);
}

export function subscribeCart(listener: () => void) {
	listeners.add(listener);
	return () => {
		listeners.delete(listener);
	};
}
