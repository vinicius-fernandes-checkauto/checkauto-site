import { useRef } from "react";

import { gsap, MOTION_OK, useGSAP } from "~/shared/lib/gsap";

type Stat = {
	value: number;
	prefix?: string;
	suffix?: string;
	before: string;
	highlight: string;
	after?: string;
};

const stats: Stat[] = [
	{
		value: 1,
		suffix: "º",
		before: "",
		highlight: "site de consultas",
		after: " do país, aberto ao público",
	},
	{
		value: 400,
		prefix: "+",
		suffix: " mil",
		before: "",
		highlight: "clientes",
		after: " atendidos",
	},
	{
		value: 150,
		prefix: "+",
		suffix: " mi",
		before: "de ",
		highlight: "registros",
		after: " na nossa base de dados",
	},
	{
		value: 800,
		prefix: "+",
		suffix: " mil",
		before: "",
		highlight: "consultas realizadas",
		after: " por mês",
	},
];

const format = ({ prefix = "", suffix = "" }: Stat, value: number) =>
	`${prefix}${Math.round(value).toLocaleString("pt-BR")}${suffix}`;

export function WhyNumbers() {
	const scope = useRef<HTMLDivElement>(null);

	useGSAP(
		() => {
			const mm = gsap.matchMedia();

			mm.add(MOTION_OK, () => {
				const trigger = { trigger: "[data-stats]", start: "top 80%" };

				gsap.from("[data-line]", {
					scaleX: 0,
					transformOrigin: "left center",
					duration: 1.2,
					ease: "power3.out",
					stagger: 0.12,
					scrollTrigger: trigger,
				});

				for (const el of gsap.utils.toArray<HTMLElement>("[data-count]")) {
					const stat = stats[Number(el.dataset.count)];
					const counter = { value: 0 };

					gsap.to(counter, {
						value: stat.value,
						duration: 1.6,
						ease: "power3.out",
						scrollTrigger: trigger,
						onUpdate: () => {
							el.textContent = format(stat, counter.value);
						},
					});
				}
			});
		},
		{ scope },
	);

	return (
		<div ref={scope}>
			<ul
				data-stats
				className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
				aria-label="Checkauto em números"
			>
				{stats.map((stat, index) => (
					<li
						key={stat.highlight}
						className="flex flex-col gap-3 rounded-3xl bg-card p-5 lg:p-6"
					>
						<span
							aria-hidden="true"
							data-line
							className="h-1 w-8 rounded-full bg-brand-green"
						/>
						<strong
							data-count={index}
							className="text-3xl/none font-medium tracking-tight text-heading tabular-nums"
						>
							{format(stat, stat.value)}
						</strong>
						<p className="text-sm/5.5 text-muted-foreground">
							{stat.before}
							<span className="font-medium text-heading">{stat.highlight}</span>
							{stat.after}
						</p>
					</li>
				))}
			</ul>
		</div>
	);
}
