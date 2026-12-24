import { Card } from "@heroui/react"
import { Code2, Gauge, type LucideIcon, Palette, Shield } from "lucide-react"
import type { FeatureIcon, FeaturesSection } from "@/data/landing"

const featureIcons: Record<FeatureIcon, LucideIcon> = {
	code2: Code2,
	palette: Palette,
	gauge: Gauge,
	shield: Shield,
}

export const Features = ({ intro, items }: FeaturesSection) => {
	return (
		<section id="features" aria-labelledby="features-title" className="w-full py-16">
			<div className="mx-auto grid max-w-6xl grid-cols-2 items-start gap-x-16">
				<div>
					<p className="mb-2 font-normal text-gray-400 text-xs tracking-widest">
						<span className="text-indigo-600">{intro.number}</span>
						<span className="mx-2 mb-0.5 inline-block h-px w-4 bg-gray-400/50 align-middle" />
						<span className="uppercase">{intro.eyebrow}</span>
					</p>
					<h2
						id="features-title"
						className="whitespace-pre-line bg-linear-to-r from-gray-800 to-gray-600 bg-clip-text font-bold text-5xl text-transparent tracking-tighter"
					>
						{intro.title}
					</h2>
					<p className="mt-8 font-extralight text-base text-gray-600 leading-relaxed">
						{intro.description}
					</p>
				</div>

				<div className="grid grid-cols-2 gap-4 justify-self-end">
					{items.map((feature) => {
						const Icon = featureIcons[feature.icon]

						return (
							<Card
								key={feature.title}
								variant="default"
								className="group relative gap-0 rounded-xl border border-gray-200 bg-transparent bg-linear-to-br from-white to-gray-50 p-4 shadow-none"
							>
								<Card.Header className="flex flex-col gap-0">
									<div className="flex h-12 w-12 items-center justify-center rounded-full border border-indigo-100 bg-linear-to-br from-white to-transparent">
										<Icon className="h-5 w-5 text-indigo-800" strokeWidth={1} aria-hidden="true" />
									</div>
									<Card.Title className="mt-4 font-semibold text-gray-800 text-sm tracking-tight">
										{feature.title}
									</Card.Title>
									<Card.Description className="mt-2 font-extralight text-gray-600 text-sm leading-relaxed">
										{feature.description}
									</Card.Description>
								</Card.Header>
							</Card>
						)
					})}
				</div>
			</div>
		</section>
	)
}
