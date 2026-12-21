import type { SectionIntro } from "./shared"

export type DocIcon = "bookOpen" | "code"

export interface DocItem {
	readonly icon: DocIcon
	readonly title: string
	readonly href: string
	readonly description: string
}

export interface DocsSection {
	readonly intro: SectionIntro
	readonly items: readonly DocItem[]
}

export const docs = {
	intro: {
		number: "05",
		eyebrow: "Documentation",
		title: "Everything you need",
		description: "Explore our guides and documentation to start building with confidence.",
	},
	items: [
		{
			icon: "bookOpen",
			title: "Quick Start",
			href: "/docs/quick-start",
			description:
				"Get up and running in minutes. Installation guides, basic setup, and your first deploy.",
		},
		{
			icon: "code",
			title: "Full API Docs",
			href: "/docs/api",
			description: "Complete reference for every component, prop, and hook. Examples included.",
		},
	],
} as const satisfies DocsSection
