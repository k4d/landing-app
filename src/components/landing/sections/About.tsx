import { Box, Braces, Globe, type LucideIcon, Sparkles } from "lucide-react"
import type { AboutIcon, AboutSection } from "@/data/landing"

const aboutIcons: Record<AboutIcon, LucideIcon> = {
	box: Box,
	braces: Braces,
	globe: Globe,
	sparkles: Sparkles,
}

export const About = ({ intro, items }: AboutSection) => {
	return (
		<section id="about" aria-labelledby="about-title" className="w-full bg-white py-16">
			<div className="mx-auto grid max-w-6xl grid-cols-2 items-start gap-x-16">
				<div>
					<p className="mb-2 font-normal text-gray-400 text-xs tracking-widest">
						<span className="text-indigo-600">{intro.number}</span>
						<span className="mx-2 mb-0.5 inline-block h-px w-4 bg-gray-400/50 align-middle" />
						<span className="uppercase">{intro.eyebrow}</span>
					</p>
					<h2
						id="about-title"
						className="bg-linear-to-r from-gray-800 to-gray-600 bg-clip-text font-bold text-5xl text-transparent tracking-tighter"
					>
						{intro.title}
					</h2>
					<p className="mt-8 font-extralight text-base text-gray-600 leading-relaxed">
						{intro.description}
					</p>
					<p className="mt-4 font-extralight text-base text-gray-600 leading-relaxed">
						{intro.note}
					</p>
				</div>

				<div className="flex flex-col gap-y-4 justify-self-end">
					{items.map((item) => {
						const Icon = aboutIcons[item.icon]

						return (
							<div key={item.title} className="flex items-center gap-x-4">
								<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-indigo-100">
									<Icon className="h-5 w-5 text-indigo-600" strokeWidth={1} aria-hidden="true" />
								</div>
								<div>
									<h3 className="font-medium text-gray-800 text-sm tracking-tight">{item.title}</h3>
									<p className="font-extralight text-gray-600 text-sm leading-relaxed">
										{item.description}
									</p>
								</div>
							</div>
						)
					})}
				</div>
			</div>
		</section>
	)
}
