export interface HeroContent {
	readonly title: string
	readonly description: string
}

export const hero = {
	title: "Build stunning interfaces with modern tools",
	description:
		"A curated stack of Astro, React, Tailwind CSS, and HeroUI — designed for fast, accessible, and beautiful landing pages.",
} as const satisfies HeroContent
