import { Card, Link } from "@heroui/react"
import { BookOpen, Code, type LucideIcon } from "lucide-react"
import type { DocIcon, DocsSection } from "@/data/landing"

const docIcons: Record<DocIcon, LucideIcon> = {
	bookOpen: BookOpen,
	code: Code,
}

export const Docs = ({ intro, items }: DocsSection) => {
	return (
		<section id="docs" aria-labelledby="docs-title" className="w-full bg-white py-16">
			<div className="mx-auto grid max-w-6xl grid-cols-2 items-start gap-x-16">
				<div>
					<p className="mb-2 font-normal text-gray-400 text-xs tracking-widest">
						<span className="text-indigo-600">{intro.number}</span>
						<span className="mx-2 mb-0.5 inline-block h-px w-4 bg-gray-400/50 align-middle" />
						<span className="uppercase">{intro.eyebrow}</span>
					</p>
					<h2
						id="docs-title"
						className="bg-linear-to-r from-gray-800 to-gray-600 bg-clip-text font-bold text-5xl text-transparent tracking-tighter"
					>
						{intro.title}
					</h2>
					<p className="mt-8 font-extralight text-base text-gray-600 leading-relaxed">
						{intro.description}
					</p>
				</div>

				<div className="grid grid-cols-2 gap-4 justify-self-end">
					{items.map((doc) => {
						const Icon = docIcons[doc.icon]

						return (
							<Card
								key={doc.title}
								variant="default"
								className="group relative gap-0 rounded-xl border border-gray-200 bg-transparent bg-linear-to-br from-gray-50 to-transparent p-4 shadow-none"
							>
								<Card.Header className="flex flex-1 flex-col gap-0">
									<div className="flex h-12 w-12 items-center justify-center rounded-full border border-indigo-100 bg-linear-to-br from-white to-transparent">
										<Icon className="h-5 w-5 text-indigo-800" strokeWidth={1} aria-hidden="true" />
									</div>
									<Card.Title className="mt-4 font-semibold text-gray-800 text-sm tracking-tight">
										{doc.title}
									</Card.Title>
									<Card.Description className="mt-2 flex-1 font-extralight text-gray-600 text-sm leading-relaxed">
										{doc.description}
									</Card.Description>
								</Card.Header>
								<Card.Footer className="mt-4">
									<Link
										href={doc.href}
										className="button button--sm button--outline border-indigo-100 no-underline motion-safe:transition-colors duration-300 hover:border-indigo-400 hover:bg-transparent"
									>
										<span className="font-normal text-xs">Read more</span>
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
