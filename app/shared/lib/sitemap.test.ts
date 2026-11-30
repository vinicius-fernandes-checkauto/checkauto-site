import { describe, expect, it } from "vitest";

import { sitemapXml } from "~/shared/lib/sitemap";

describe("sitemapXml", () => {
	it("gera um <url> por caminho, com o endereço absoluto do site", () => {
		const xml = sitemapXml(["/", "/faq"]);

		expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>');
		expect(xml).toContain(
			'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		);
		expect(xml).toContain("<loc>https://www.checkauto.com.br/</loc>");
		expect(xml).toContain("<loc>https://www.checkauto.com.br/faq</loc>");
	});

	it("ignora caminhos repetidos", () => {
		const xml = sitemapXml(["/faq", "/faq"]);

		expect(xml.match(/<url>/g)).toHaveLength(1);
	});

	it("escapa caracteres especiais do XML", () => {
		expect(sitemapXml(["/busca?a=1&b=2"])).toContain(
			"<loc>https://www.checkauto.com.br/busca?a=1&amp;b=2</loc>",
		);
	});
});
