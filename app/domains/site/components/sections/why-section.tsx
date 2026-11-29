import { Arc } from "~/domains/site/components/arc";
import { ClientsCarousel } from "~/domains/site/components/clients-carousel";
import { SectionEyebrow } from "~/domains/site/components/section-eyebrow";
import { WhyNumbers } from "~/domains/site/components/sections/why-numbers";
import { IconBadge } from "~/shared/components/icon-badge";
import {
	FileTextIcon,
	FlagIcon,
	LandmarkIcon,
} from "~/shared/components/icons";
import { cn } from "~/shared/lib/utils";

const sources = ["SENATRAN", "DETRANs", "PRODESP", "e outros"];

const card =
	"relative flex flex-col justify-between gap-6 overflow-hidden rounded-3xl p-6 transition-transform duration-200 hover:scale-102 sm:rounded-4xl lg:gap-4 lg:p-5";

export function WhySection() {
	return (
		<div className="relative isolate overflow-hidden bg-background">
			<Arc className="-top-64 -right-72 w-152 rotate-200 bg-brand-green/15 max-lg:w-96" />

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
						<li className={cn(card, "min-h-56 bg-brand-blue text-white")}>
							<Arc className="-right-32 -bottom-40 z-0 w-72 bg-brand-green/20" />
							<IconBadge className="relative bg-brand-green text-brand-blue">
								<FlagIcon aria-hidden="true" />
							</IconBadge>
							<div className="relative flex flex-col gap-2.5">
								<strong className="text-6xl/none flex flex-col gap-1.5 font-medium tracking-tighter text-brand-green">
									<span className="text-base/none font-medium tracking-normal text-white">
										Desde
									</span>
									2000
								</strong>
								<p className="text-base/6 text-mist">
									Lançamos o primeiro site de consultas veiculares do Brasil
									aberto ao público.
								</p>
							</div>
						</li>

						<li className={cn(card, "min-h-56 bg-brand-green text-brand-blue")}>
							<IconBadge className="bg-brand-blue text-brand-green">
								<FileTextIcon aria-hidden="true" />
							</IconBadge>
							<div className="flex flex-col gap-4">
								<div className="flex flex-col gap-1.5">
									<strong className="text-6xl/none font-medium tracking-tighter">
										+40
									</strong>
									<h3 className="text-lg/snug font-semibold tracking-tight">
										informações em um extrato completo
									</h3>
								</div>
								<div className="flex flex-col gap-2 border-t border-brand-blue/15 pt-4">
									<h3 className="flex items-center gap-2 text-sm font-semibold">
										<LandmarkIcon aria-hidden="true" className="size-4" />
										Fontes oficiais, em tempo real
									</h3>
									<ul className="flex flex-wrap gap-1.5">
										{sources.map((source) => (
											<li
												key={source}
												className="rounded-full bg-brand-blue/10 px-2.5 py-1 text-xs font-semibold"
											>
												{source}
											</li>
										))}
									</ul>
								</div>
							</div>
						</li>

						<li
							className={cn(
								card,
								"justify-center border border-border bg-card sm:col-span-2 lg:col-span-1",
							)}
						>
							<h3 className="text-center text-sm/5 font-medium text-heading">
								Alguns dos clientes que confiam em nossas informações para
								decidir sobre veículos
							</h3>
							<ClientsCarousel />
						</li>
					</ul>

					<div className="pt-6 lg:pt-4">
						<WhyNumbers />
					</div>
				</div>
			</section>
		</div>
	);
}
