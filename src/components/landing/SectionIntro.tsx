import type { ReactNode } from "react"
import type { SectionIntro as SectionIntroData } from "@/data/landing"

interface SectionIntroProps {
	id: string
	intro: SectionIntroData
	titleClassName?: string
	children?: ReactNode
}

export const SectionIntro = ({ id, intro, titleClassName, children }: SectionIntroProps) => {
	return (
		<div>
			<p className="mb-2 font-normal text-gray-400 text-xs tracking-widest">
				<span className="text-indigo-600">{intro.number}</span>
				<span
					aria-hidden="true"
					className="mx-2 mb-0.5 inline-block h-px w-4 bg-gray-400/50 align-middle"
				/>
				<span className="uppercase">{intro.eyebrow}</span>
			</p>
			<h2
				id={id}
				className={`bg-linear-to-r from-gray-800 to-gray-600 bg-clip-text font-bold text-5xl text-transparent tracking-tighter${titleClassName ? ` ${titleClassName}` : ""}`}
			>
				{intro.title}
			</h2>
			<p className="mt-8 font-extralight text-base text-gray-600 leading-relaxed">
				{intro.description}
			</p>
			{children}
		</div>
	)
}
