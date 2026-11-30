import { zodResolver } from "@hookform/resolvers/zod";
import { useId } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { z } from "zod";

import { PLAN_STORAGE_KEY, plans } from "~/content/plans";
import { LicensePlate } from "~/shared/components/license-plate";
import { Button } from "~/shared/components/ui/button";
import { addToCart } from "~/shared/lib/cart";
import { cn } from "~/shared/lib/utils";
import { withMask } from "~/shared/utils/form";
import { normalizePlate, plateSchema } from "~/shared/utils/plate";

const plateFormSchema = z.object({ plate: plateSchema });

export const PLATE_STORAGE_KEY = "checkauto:plate";

export const HERO_PLATE_INPUT_ID = "placa";

function takeChosenPlan() {
	try {
		const planId = sessionStorage.getItem(PLAN_STORAGE_KEY);
		sessionStorage.removeItem(PLAN_STORAGE_KEY);
		return plans.some((plan) => plan.id === planId) ? planId : null;
	} catch {
		return null;
	}
}

export function focusHeroPlateInput() {
	const input = document.getElementById(HERO_PLATE_INPUT_ID);
	if (!input) return false;

	input.scrollIntoView({ block: "center" });
	input.focus({ preventScroll: true });
	return true;
}

type PlateFormProps = {
	inputId?: string;
	className?: string;
	onSubmitted?: (plate: string) => void;
};

export function PlateForm({
	inputId: customInputId,
	className,
	onSubmitted,
}: PlateFormProps) {
	const navigate = useNavigate();
	const generatedInputId = useId();
	const inputId = customInputId ?? generatedInputId;
	const messageId = useId();
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(plateFormSchema),
		defaultValues: { plate: "" },
	});
	const error = errors.plate?.message;

	function submit({ plate }: z.output<typeof plateFormSchema>) {
		try {
			sessionStorage.setItem(PLATE_STORAGE_KEY, plate);
		} catch {}

		if (onSubmitted) {
			onSubmitted(plate);
			return;
		}

		const planId = takeChosenPlan();
		if (planId) {
			addToCart({ plate, planId });
			navigate("/carrinho");
			return;
		}

		navigate("/#pacotes");
	}

	return (
		<form
			noValidate
			onSubmit={handleSubmit(submit)}
			className={cn("flex w-full max-w-lg flex-col gap-2", className)}
		>
			<div
				className={cn(
					"flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-1.5 sm:rounded-full sm:border sm:bg-card sm:p-1.5 sm:has-[input:focus-visible]:outline-3 sm:has-[input:focus-visible]:outline-offset-2 sm:has-[input:focus-visible]:outline-ring sm:has-[input:focus-visible]:outline-solid",
					error ? "sm:border-destructive" : "sm:border-border",
				)}
			>
				<div
					className={cn(
						"@container flex min-h-16 min-w-0 flex-1 items-center gap-1.5 rounded-full border bg-card p-1.5 has-[input:focus-visible]:outline-3 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-ring has-[input:focus-visible]:outline-solid sm:min-h-0 sm:border-0 sm:bg-transparent sm:p-0 sm:has-[input:focus-visible]:outline-none",
						error ? "border-destructive" : "border-border",
					)}
				>
					<label
						htmlFor={inputId}
						className="max-w-24 shrink-0 pl-3 text-sm/4 font-medium text-heading @max-3xs:sr-only"
					>
						Informe a placa do veículo
					</label>
					<LicensePlate
						className={cn(
							"h-14 flex-1 has-[input:focus-visible]:border-highlight sm:h-12",
							error && "border-destructive",
						)}
					>
						<input
							id={inputId}
							type="text"
							inputMode="text"
							autoComplete="off"
							autoCapitalize="characters"
							spellCheck={false}
							maxLength={8}
							placeholder="ABC1D23"
							{...withMask(register("plate"), normalizePlate)}
							aria-invalid={error ? true : undefined}
							aria-describedby={messageId}
							className="text-xl/none w-full min-w-0 bg-transparent text-center font-semibold tracking-wider text-brand-blue-dark uppercase outline-none placeholder:text-brand-blue-dark/25 focus-visible:outline-none sm:tracking-widest"
						/>
					</LicensePlate>
				</div>
				<Button
					type="submit"
					className="h-14 w-full shrink-0 sm:h-12 sm:w-auto"
				>
					Consultar
				</Button>
			</div>
			<p
				id={messageId}
				aria-live="polite"
				className="px-5 text-sm/5.5 font-medium text-destructive empty:hidden"
			>
				{error}
			</p>
		</form>
	);
}
