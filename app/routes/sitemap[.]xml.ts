import { plans } from "~/content/plans";
import { sitemapXml } from "~/shared/lib/sitemap";

const pages = [
	"/",
	...plans.map((plan) => plan.detailsUrl),
	"/ainda-nao-tenho-placa",
	"/faq",
	"/sobre-nos",
	"/imprensa",
	"/contato",
	"/aspectos-legais",
	"/contrato",
	"/politica-de-privacidade",
];

export function loader() {
	return new Response(sitemapXml(pages), {
		headers: { "Content-Type": "application/xml; charset=utf-8" },
	});
}
