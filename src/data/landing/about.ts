import type { SectionIntro } from "./shared"

export interface AboutIntro extends SectionIntro {
	readonly note: string
}

export type AboutIcon = "box" | "braces" | "globe" | "sparkles"

export interface AboutItem {
	readonly icon: AboutIcon
	readonly title: string
	readonly description: string
}

export interface AboutSection {
	readonly intro: AboutIntro
	readonly items: readonly AboutItem[]
}

export const about = {
	intro: {
		number: "03",
		eyebrow: "About",
		title: "Built for teams that ship with confidence",
		description:
			"We combine the best of static site generation with modern component frameworks. Astro delivers near-instant loads, React brings interactivity where it matters, and Tailwind CSS keeps every pixel on brand.",
		note: "No bloated bundles. No unnecessary JavaScript. Just a focused stack that lets you move fast without breaking things.",
	},
	items: [
		{
			icon: "box",
			title: "Zero-config",
			description: "Start building instantly with a curated stack that just works.",
		},
		{
			icon: "braces",
			title: "Minimal JS",
			description: "Ship less JavaScript. Astro delivers near-zero runtime by default.",
		},
		{
			icon: "globe",
			title: "Edge-ready",
			description: "Deploy anywhere — fast by default, faster with edge compute.",
		},
		{
			icon: "sparkles",
			title: "Designed for scale",
			description: "Component islands, partial hydration, and lazy loading built in.",
		},
	],
} as const satisfies AboutSection
