import { recommendedPlanLabel } from "~/content/plans";
import { cn } from "~/shared/lib/utils";

type PlanBadgeProps = { className?: string };

export function PlanBadge({ className }: PlanBadgeProps) {
	return (
		<span
			className={cn(
				"rounded-full bg-brand-green px-3 py-1 text-xs font-semibold tracking-wider whitespace-nowrap text-brand-blue uppercase",
				className,
			)}
		>
			{recommendedPlanLabel}
		</span>
	);
}
