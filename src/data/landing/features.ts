import type { SectionIntro } from "./shared"

export type FeatureIcon = "code2" | "palette" | "gauge" | "shield"

export interface FeatureItem {
	readonly icon: FeatureIcon
	readonly title: string
	readonly description: string
}

export interface FeaturesSection {
	readonly intro: SectionIntro
	readonly items: readonly FeatureItem[]
}

export const features = {
	intro: {
		number: "02",
		eyebrow: "Features",
		title: "Everything you need to\nship fast",
		description:
			"A curated set of tools and conventions that eliminate decision fatigue and let you focus on what matters — building your product.",
	},
	items: [
		{
			icon: "code2",
			title: "Modern stack",
			description:
				"React 19, TypeScript strict mode, and HeroUI v3 components. Built with Bun for speed and Biome for clean code.",
		},
		{
			icon: "palette",
			title: "Beautiful by default",
			description:
				"Tailwind CSS v4 with a carefully crafted design system. Consistent spacing, typography, and color out of the box.",
		},
		{
			icon: "gauge",
			title: "Lightning fast",
			description:
				"Astro delivers near-instant page loads by shipping zero JavaScript by default. Add interactivity only where you need it.",
		},
		{
			icon: "shield",
			title: "Battle tested",
			description:
				"Type-safe from top to bottom. Strict TypeScript, accessibility-first components, and a proven architecture.",
		},
	],
} as const satisfies FeaturesSection
