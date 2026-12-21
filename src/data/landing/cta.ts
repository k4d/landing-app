import type { SectionHeading } from "./shared"

export interface CtaForm {
	readonly emailLabel: string
	readonly emailPlaceholder: string
	readonly emailError: string
	readonly submitLabel: string
}

export interface CtaSection {
	readonly intro: SectionHeading
	readonly form: CtaForm
}

export const cta = {
	intro: {
		eyebrow: "Get early access",
		title: "Ready to ship faster?",
		description:
			"Join the waitlist and be the first to try the platform. No spam, just updates when we launch.",
	},
	form: {
		emailLabel: "Email",
		emailPlaceholder: "you@example.com",
		emailError: "Please enter a valid email",
		submitLabel: "Join Waitlist",
	},
} as const satisfies CtaSection
