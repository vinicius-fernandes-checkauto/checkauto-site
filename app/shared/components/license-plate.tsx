import type { ReactNode } from "react";

import { cn } from "~/shared/lib/utils";

type LicensePlateProps = {
	children: ReactNode;
	className?: string;
};

export function LicensePlate({ children, className }: LicensePlateProps) {
	return (
		<span
			className={cn(
				"flex min-w-0 flex-col overflow-hidden rounded-sm border-2 border-brand-blue-dark bg-white text-brand-blue-dark",
				className,
			)}
		>
			<span
				aria-hidden="true"
				className="text-xs/none bg-brand-blue py-0.5 text-center font-semibold tracking-widest text-white"
			>
				BRASIL
			</span>
			<span className="flex min-h-0 flex-1 items-center justify-center px-2">
				{children}
			</span>
		</span>
	);
}
