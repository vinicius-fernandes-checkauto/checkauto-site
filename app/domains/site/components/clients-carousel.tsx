import bradesco from "~/assets/clients/bradesco.webp";
import caixa from "~/assets/clients/caixa.webp";
import mercadoLivre from "~/assets/clients/mercado-livre.webp";
import olx from "~/assets/clients/olx.webp";
import randoncorp from "~/assets/clients/randoncorp.webp";
import rodobens from "~/assets/clients/rodobens.webp";
import suhai from "~/assets/clients/suhai.webp";
import tokioMarine from "~/assets/clients/tokio-marine.webp";
import { cn } from "~/shared/lib/utils";

const rows = [
	[
		{
			name: "Tokio Marine Seguradora",
			src: tokioMarine,
			width: 109,
			height: 96,
			className: "h-10",
		},
		{
			name: "Suhai Seguradora",
			src: suhai,
			width: 180,
			height: 72,
			className: "h-7",
		},
		{ name: "Caixa", src: caixa, width: 308, height: 72, className: "h-5" },
		{
			name: "Rodobens",
			src: rodobens,
			width: 411,
			height: 72,
			className: "h-4",
		},
	],
	[
		{
			name: "Bradesco",
			src: bradesco,
			width: 115,
			height: 96,
			className: "h-10",
		},
		{
			name: "Mercado Livre",
			src: mercadoLivre,
			width: 285,
			height: 72,
			className: "h-7",
		},
		{ name: "OLX", src: olx, width: 137, height: 72, className: "h-6" },
		{
			name: "Randoncorp",
			src: randoncorp,
			width: 647,
			height: 72,
			className: "h-3.5",
		},
	],
];

const copies = [0, 1, 2];

export function ClientsCarousel() {
	return (
		<div className="flex flex-col gap-2.5">
			{rows.map((row, rowIndex) => (
				<div
					key={row[0].name}
					className="group flex overflow-hidden rounded-2xl bg-brand-blue/6 mask-x-from-85% mask-x-to-100% [--marquee-duration:28s] motion-safe:h-16 motion-reduce:mask-none motion-reduce:py-4 motion-safe:lg:h-20"
				>
					{copies.map((copy) => (
						<ul
							key={copy}
							aria-hidden={copy > 0 || undefined}
							className={cn(
								"flex shrink-0 animate-marquee items-center group-hover:paused motion-reduce:animate-none",
								rowIndex > 0 && "[animation-direction:reverse]",
								copy === 0
									? "motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-4"
									: "motion-reduce:hidden",
							)}
						>
							{row.map((client) => (
								<li key={client.name} className="px-6 lg:px-7">
									<span
										role="img"
										aria-label={client.name}
										style={{
											maskImage: `url(${client.src})`,
											aspectRatio: `${client.width} / ${client.height}`,
										}}
										className={cn(
											client.className,
											"block bg-heading mask-contain mask-center mask-no-repeat",
										)}
									/>
								</li>
							))}
						</ul>
					))}
				</div>
			))}
		</div>
	);
}
