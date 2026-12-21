export interface HeroContent {
	readonly title: string
	readonly description: string
}

export interface SectionHeading {
	readonly eyebrow: string
	readonly title: string
	readonly description: string
}

export interface SectionIntro extends SectionHeading {
	readonly number: string
}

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

export interface LandingContent {
	readonly hero: HeroContent
	readonly products: ProductsSection
	readonly features: FeaturesSection
	readonly about: AboutSection
	readonly contact: ContactSection
	readonly docs: DocsSection
	readonly cta: CtaSection
}

export const landing = {
	hero: {
		title: "Build stunning interfaces with modern tools",
		description:
			"A curated stack of Astro, React, Tailwind CSS, and HeroUI — designed for fast, accessible, and beautiful landing pages.",
	},
	products: {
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
	},
	features: {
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
	},
	about: {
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
	},
	contact: {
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
	},
	docs: {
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
	},
	cta: {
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
	},
} as const satisfies LandingContent
