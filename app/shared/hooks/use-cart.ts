import { useSyncExternalStore } from "react";

import { getCart, getServerCart, subscribeCart } from "~/shared/lib/cart";

export function useCart() {
	return useSyncExternalStore(subscribeCart, getCart, getServerCart);
}
