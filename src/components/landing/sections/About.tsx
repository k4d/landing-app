import { Box, Braces, Globe, type LucideIcon, Sparkles } from "lucide-react"
import { SectionIntro } from "@/components/landing/SectionIntro"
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
				<SectionIntro id="about-title" intro={intro}>
					<p className="mt-4 font-extralight text-base text-gray-600 leading-relaxed">
						{intro.note}
					</p>
				</SectionIntro>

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
