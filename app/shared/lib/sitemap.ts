import { absoluteUrl } from "~/shared/lib/seo";

const escapeXml = (value: string) =>
	value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&apos;");

export function sitemapXml(paths: readonly string[]) {
	const urls = [...new Set(paths)]
		.map(
			(path) =>
				`\t<url>\n\t\t<loc>${escapeXml(absoluteUrl(path))}</loc>\n\t</url>`,
		)
		.join("\n");

	return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
