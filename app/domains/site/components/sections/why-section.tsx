import { ClientsCarousel } from "~/domains/site/components/clients-carousel";
import { SectionEyebrow } from "~/domains/site/components/section-eyebrow";
import { WhyNumbers } from "~/domains/site/components/sections/why-numbers";
import { cn } from "~/shared/lib/utils";

const sources = ["SENATRAN", "DETRANs", "PRODESP", "outros"];

const card =
	"relative flex flex-col justify-between gap-5 overflow-hidden rounded-3xl p-5 transition-transform duration-200 hover:scale-102 lg:gap-3";

export function WhySection() {
	return (
		<div className="relative isolate overflow-hidden bg-background">
			<section
				id="por-que-checkauto"
				aria-labelledby="por-que-checkauto-titulo"
				className="relative lg:flex lg:min-h-svh lg:items-center"
			>
				<div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-16 sm:px-8 lg:gap-6 lg:py-8">
					<div className="flex flex-col gap-3">
						<SectionEyebrow>Por que Checkauto</SectionEyebrow>
						<h2
							id="por-que-checkauto-titulo"
							className="text-3xl/tight font-normal tracking-tight text-balance text-heading lg:text-4xl/tight xl:text-5xl/tight"
						>
							A <span className="text-highlight">primeira</span> do Brasil. A
							mais completa e <span className="text-highlight">confiável</span>!
						</h2>
					</div>

					<ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.7fr)]">
						<li className={cn(card, "min-h-44 bg-brand-blue text-white")}>
							<div className="flex flex-col gap-1">
								<span className="text-sm font-medium text-mist">Desde</span>
								<strong className="text-6xl/none font-normal tracking-tight">
									2000
								</strong>
							</div>
							<p className="max-w-[24ch] text-sm/5 font-medium">
								Lançamos o primeiro site de consultas veiculares do Brasil
								aberto ao público
							</p>
						</li>

						<li className={cn(card, "min-h-44 bg-brand-green text-brand-blue")}>
							<div className="flex flex-col gap-2">
								<strong className="text-6xl/none font-normal tracking-tight">
									+40
								</strong>
								<h3 className="max-w-[20ch] text-sm/5 font-medium">
									Informações em um extrato completo
								</h3>
							</div>
							<div className="flex flex-col gap-1 text-sm/5 font-medium">
								<h3>Fontes oficiais em tempo real</h3>
								<p className="uppercase">{sources.join(" • ")}</p>
							</div>
						</li>

						<li
							className={cn(
								card,
								"justify-center bg-card sm:col-span-2 lg:col-span-1",
							)}
						>
							<h3 className="text-center text-sm/5 font-medium text-heading">
								Alguns dos clientes que confiam em nossas informações para
								decidir sobre veículos
							</h3>
							<ClientsCarousel />
						</li>
					</ul>

					<div className="pt-8 lg:pt-10">
						<WhyNumbers />
					</div>
				</div>
			</section>
		</div>
	);
}
