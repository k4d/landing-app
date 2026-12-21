import { Link } from "@heroui/react"
import { ArrowUp } from "lucide-react"
import { Logo } from "./Logo"

const footerLinks = {
	products: [
		{ label: "Landing Kit", href: "/#products" },
		{ label: "Layout Framework", href: "/#products" },
		{ label: "UI Kit", href: "/#products" },
		{ label: "Component Library", href: "/#products" },
		{ label: "Analytics Hub", href: "/#products" },
		{ label: "Asset Optimizer", href: "/#products" },
	],
	docs: [
		{ label: "Quick Start", href: "/#docs" },
		{ label: "Full API Docs", href: "/#docs" },
	],
	company: [
		{ label: "About Us", href: "/#about" },
		{ label: "Contact", href: "/#contact" },
	],
}

export const Footer = () => {
	return (
		<footer className="border-gray-200 border-t bg-gray-50">
			<div className="mx-auto max-w-6xl py-8">
				<div className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-x-16">
					<div>
						<Logo />
						<p className="mt-4 max-w-xs font-extralight text-gray-500 text-sm leading-relaxed">
							A curated stack of Astro, React, Tailwind CSS, and HeroUI — designed for fast,
							accessible, and beautiful landing pages.
						</p>
					</div>

					<div>
						<h4 className="font-medium text-gray-800 text-sm tracking-tight">Products</h4>
						<ul className="mt-4 flex flex-col gap-y-1">
							{footerLinks.products.map((link) => (
								<li key={link.label}>
									<Link
										href={link.href}
										className="font-normal text-gray-500 text-sm no-underline transition-colors hover:text-indigo-800 hover:no-underline active:no-underline"
									>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</div>

					<div>
						<h4 className="font-medium text-gray-800 text-sm tracking-tight">Docs</h4>
						<ul className="mt-4 flex flex-col gap-y-1">
							{footerLinks.docs.map((link) => (
								<li key={link.label}>
									<Link
										href={link.href}
										className="font-light text-gray-500 text-sm no-underline transition-colors hover:text-indigo-800 hover:no-underline active:no-underline"
									>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</div>

					<div>
						<h4 className="font-medium text-gray-800 text-sm tracking-tight">Company</h4>
						<ul className="mt-4 flex flex-col gap-y-1">
							{footerLinks.company.map((link) => (
								<li key={link.label}>
									<Link
										href={link.href}
										className="font-light text-gray-500 text-sm no-underline transition-colors hover:text-indigo-800 hover:no-underline active:no-underline"
									>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</div>
				</div>

				<div className="mt-8 flex items-center justify-between border-gray-200 border-t pt-8">
					<p className="font-light text-gray-400 text-sm">
						&copy; {new Date().getFullYear()} Landing App. All rights reserved.
					</p>
					<Link
						href="/#hero"
						className="gap-x-1 font-light text-gray-400 text-sm no-underline hover:text-gray-600 hover:no-underline active:no-underline"
					>
						Back to top
						<Link.Icon aria-hidden="true" className="ms-0 size-4">
							<ArrowUp strokeWidth={1.5} className="h-4 w-4" />
						</Link.Icon>
					</Link>
				</div>
			</div>
		</footer>
	)
}
