import type { SectionIntro } from "./shared"

export type ProductIcon = "cpu" | "layoutTemplate" | "shapes" | "monitor" | "cloud" | "hardDrive"

export interface ProductItem {
	readonly icon: ProductIcon
	readonly title: string
	readonly href: string
	readonly description: string
	readonly badge?: string
}

export interface ProductsSection {
	readonly intro: SectionIntro
	readonly items: readonly ProductItem[]
}

export const products = {
	intro: {
		number: "01",
		eyebrow: "Products",
		title: "Tools that scale with your workflow",
		description:
			"From landing pages to full product suites — each tool is built to integrate seamlessly with your existing stack.",
	},
	items: [
		{
			icon: "cpu",
			title: "Landing Kit",
			href: "/products/landing-kit",
			description:
				"Pre-built, fully responsive landing page templates. Drop in your content and deploy in minutes.",
			badge: "Popular",
		},
		{
			icon: "layoutTemplate",
			title: "Layout Framework",
			href: "/products/layout-framework",
			description:
				"Responsive page structure and layout primitives built on Tailwind CSS v4. Compose sections, grids, and spacing without boilerplate.",
			badge: "New",
		},
		{
			icon: "shapes",
			title: "UI Kit",
			href: "/products/ui-kit",
			description:
				"Ready-to-use interface elements and patterns built on HeroUI v3. Consistent styling, accessible by default.",
			badge: "Stable",
		},
		{
			icon: "monitor",
			title: "Component Library",
			href: "/products/component-library",
			description:
				"Accessible, themeable UI components built on HeroUI v3. Designed for speed and consistency.",
			badge: "Beta",
		},
		{
			icon: "cloud",
			title: "Analytics Hub",
			href: "/products/analytics-hub",
			description:
				"Real-time dashboard for page performance, user behavior, and conversion tracking.",
			badge: "New",
		},
		{
			icon: "hardDrive",
			title: "Asset Optimizer",
			href: "/products/asset-optimizer",
			description:
				"Automated image compression, code splitting, and bundle analysis. Keep your builds lean.",
			badge: "Stable",
		},
	],
} as const satisfies ProductsSection
