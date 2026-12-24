import { Card, Chip, Link } from "@heroui/react"
import {
	Cloud,
	Cpu,
	HardDrive,
	LayoutTemplate,
	type LucideIcon,
	Monitor,
	Shapes,
} from "lucide-react"
import type { ProductIcon, ProductsSection } from "@/data/landing"

const productIcons: Record<ProductIcon, LucideIcon> = {
	cpu: Cpu,
	layoutTemplate: LayoutTemplate,
	shapes: Shapes,
	monitor: Monitor,
	cloud: Cloud,
	hardDrive: HardDrive,
}

export const Products = ({ intro, items }: ProductsSection) => {
	return (
		<section id="products" aria-labelledby="products-title" className="w-full bg-white py-16">
			<div className="mx-auto grid max-w-6xl grid-cols-2 items-start gap-x-16">
				<div>
					<p className="mb-2 font-normal text-gray-400 text-xs tracking-widest">
						<span className="text-indigo-600">{intro.number}</span>
						<span className="mx-2 mb-0.5 inline-block h-px w-4 bg-gray-400/50 align-middle" />
						<span className="uppercase">{intro.eyebrow}</span>
					</p>
					<h2
						id="products-title"
						className="bg-linear-to-r from-gray-800 to-gray-600 bg-clip-text font-bold text-5xl text-transparent tracking-tighter"
					>
						{intro.title}
					</h2>
					<p className="mt-8 font-extralight text-base text-gray-600 leading-relaxed">
						{intro.description}
					</p>
				</div>

				<div className="grid grid-cols-2 gap-4 justify-self-end">
					{items.map((product) => {
						const Icon = productIcons[product.icon]

						return (
							<Card
								key={product.title}
								variant="default"
								className="group relative h-full gap-0 rounded-xl border border-gray-200 bg-transparent bg-linear-to-br from-gray-50 to-transparent p-4 shadow-none"
							>
								{product.badge && (
									<Chip
										size="sm"
										variant="soft"
										className="absolute top-4 right-4 px-2 font-normal text-xs"
									>
										{product.badge}
									</Chip>
								)}
								<Card.Header className="flex flex-1 flex-col gap-0">
									<div className="flex h-12 w-12 items-center justify-center rounded-full border border-indigo-100 bg-linear-to-br from-white to-transparent">
										<Icon className="h-5 w-5 text-indigo-800" strokeWidth={1} aria-hidden="true" />
									</div>
									<Card.Title className="mt-4 font-semibold text-gray-800 text-sm tracking-tight">
										{product.title}
									</Card.Title>
									<Card.Description className="mt-2 flex-1 font-extralight text-gray-600 text-sm leading-relaxed">
										{product.description}
									</Card.Description>
								</Card.Header>
								<Card.Footer className="mt-4">
									<Link
										href={product.href}
										className="button button--sm button--outline border-indigo-100 no-underline motion-safe:transition-colors duration-300 hover:border-indigo-400 hover:bg-transparent"
									>
										<span className="font-normal text-xs">Learn more</span>
									</Link>
								</Card.Footer>
							</Card>
						)
					})}
				</div>
			</div>
		</section>
	)
}
