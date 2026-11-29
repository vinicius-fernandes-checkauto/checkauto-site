import { type Plan, plans } from "~/content/plans";

export type { CartItem } from "~/shared/lib/cart";

export type AppliedCoupon = {
	code: string;
	percent: number;
};

export const demoCoupons: Record<string, number> = {
	BEMVINDO10: 10,
};

export function findPlan(planId: Plan["id"]) {
	return (
		plans.find((plan) => plan.id === planId) ??
		plans.find((plan) => plan.recommended) ??
		plans[0]
	);
}

export function priceToCents(price: string) {
	return Math.round(Number(price.replace(",", ".")) * 100);
}

export function formatCents(cents: number) {
	return (cents / 100).toLocaleString("pt-BR", {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	});
}
