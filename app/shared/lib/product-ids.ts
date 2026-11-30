const productIds: Record<string, string | undefined> = {
	"checkauto-standard": import.meta.env.VITE_PRODUCT_ID_STANDARD,
	"checkauto-master": import.meta.env.VITE_PRODUCT_ID_MASTER,
	"checkauto-plus": import.meta.env.VITE_PRODUCT_ID_PLUS,
};

export function productIdFor(planId: string) {
	return productIds[planId] || null;
}
