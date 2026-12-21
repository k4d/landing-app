import type { SectionIntro } from "./shared"

export type ContactIcon = "mail" | "mapPin" | "messageSquare"

export interface ContactInfoItem {
	readonly icon: ContactIcon
	readonly title: string
	readonly text: string
	readonly href?: string
}

export interface ContactForm {
	readonly firstNameLabel: string
	readonly firstNamePlaceholder: string
	readonly lastNameLabel: string
	readonly lastNamePlaceholder: string
	readonly emailLabel: string
	readonly emailPlaceholder: string
	readonly emailDescription: string
	readonly emailError: string
	readonly messageLabel: string
	readonly messagePlaceholder: string
	readonly messageError: string
	readonly messageCounterSuffix: string
	readonly submitLabel: string
}

export interface ContactSection {
	readonly intro: SectionIntro
	readonly items: readonly ContactInfoItem[]
	readonly form: ContactForm
}

export const contact = {
	intro: {
		number: "04",
		eyebrow: "Contact",
		title: "Let's build something together",
		description: "Have a project in mind? Reach out and we'll help you turn it into reality.",
	},
	items: [
		{
			icon: "mail",
			title: "Email",
			text: "hello@landingapp.dev",
			href: "mailto:hello@landingapp.dev",
		},
		{
			icon: "mapPin",
			title: "Location",
			text: "San Francisco, CA",
		},
		{
			icon: "messageSquare",
			title: "Live Chat",
			text: "Available 9am — 5pm PST",
		},
	],
	form: {
		firstNameLabel: "First name",
		firstNamePlaceholder: "John",
		lastNameLabel: "Last name",
		lastNamePlaceholder: "Doe",
		emailLabel: "Email",
		emailPlaceholder: "john@example.com",
		emailDescription: "We'll never share your email.",
		emailError: "Please enter a valid email",
		messageLabel: "Message",
		messagePlaceholder: "Tell us about your project...",
		messageError: "Message must be at least 10 characters",
		messageCounterSuffix: "of 500 characters (min 10)",
		submitLabel: "Send Message",
	},
} as const satisfies ContactSection
