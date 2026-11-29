import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

import { accountNav } from "~/content/navigation";
import {
	payOrder,
	placeOrders,
} from "~/domains/account/services/account.service";
import { toApiError } from "~/shared/lib/api";
import { type CartItem, clearCart } from "~/shared/lib/cart";
import { stripeProductId } from "~/shared/lib/stripe-products";

export function useCheckout() {
	const navigate = useNavigate();
	const [pending, setPending] = useState(false);
	const [paying, setPaying] = useState<string | null>(null);

	async function checkout(items: CartItem[]) {
		setPending(true);
		try {
			const result = await placeOrders(
				items.map((item) => ({
					plate: item.plate,
					productId: stripeProductId(item.planId),
				})),
			);
			clearCart();

			if (result.kind === "payment") {
				window.location.assign(result.url);
				return;
			}

			toast.success(`${result.orderIds.length} pedidos criados`, {
				description: "Pague cada um pelo botão “Pagar agora”.",
			});
			navigate(`${accountNav.queries.to}?situacao=awaiting_payment`);
			setPending(false);
		} catch (error) {
			toast.error("Não foi possível finalizar a compra", {
				description: toApiError(error).message,
			});
			setPending(false);
		}
	}

	async function pay(orderId: string) {
		setPaying(orderId);
		try {
			window.location.assign(await payOrder(orderId));
		} catch (error) {
			toast.error("Não foi possível abrir o pagamento", {
				description: toApiError(error).message,
			});
			setPaying(null);
		}
	}

	return { pending, checkout, paying, pay };
}
