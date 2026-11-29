import { beforeEach, describe, expect, it, vi } from "vitest";

import { addToCart, clearCart, getCart, setCart, subscribeCart } from "./cart";

const store = new Map<string, string>();

vi.stubGlobal("sessionStorage", {
	getItem: (key: string) => store.get(key) ?? null,
	setItem: (key: string, value: string) => store.set(key, value),
});

beforeEach(() => {
	store.clear();
	clearCart();
});

describe("carrinho", () => {
	it("guarda os itens na sessão e troca o pacote de uma placa repetida", () => {
		addToCart({ plate: "ABC1D23", planId: "checkauto-plus" });
		addToCart({ plate: "XYZ4E56", planId: "checkauto-master" });
		addToCart({ plate: "ABC1D23", planId: "checkauto-standard" });

		expect(getCart()).toEqual([
			{ plate: "XYZ4E56", planId: "checkauto-master" },
			{ plate: "ABC1D23", planId: "checkauto-standard" },
		]);
		expect(JSON.parse(store.get("checkauto:cart") ?? "[]")).toHaveLength(2);
	});

	it("devolve a mesma lista enquanto nada muda", () => {
		setCart([{ plate: "ABC1D23", planId: "checkauto-plus" }]);
		expect(getCart()).toBe(getCart());
	});

	it("ignora conteúdo inválido na sessão", () => {
		store.set(
			"checkauto:cart",
			'[{"plate":"ABC1D23","planId":"checkauto-plus"},{"plate":1}]',
		);
		expect(getCart()).toEqual([{ plate: "ABC1D23", planId: "checkauto-plus" }]);

		store.set("checkauto:cart", "{quebrado");
		expect(getCart()).toEqual([]);
	});

	it("avisa quem está ouvindo", () => {
		const listener = vi.fn();
		const unsubscribe = subscribeCart(listener);
		addToCart({ plate: "ABC1D23", planId: "checkauto-plus" });
		unsubscribe();
		clearCart();

		expect(listener).toHaveBeenCalledTimes(1);
	});
});
