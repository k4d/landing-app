import { Link } from "@heroui/react"
import { ArrowRight } from "lucide-react"
import type { ReactElement } from "react"
import type { HeroContent } from "@/data/landing"

export const Hero = ({ title, description }: HeroContent): ReactElement => {
	return (
		<section
			id="hero"
			aria-labelledby="hero-title"
			className="relative w-full overflow-hidden py-24"
		>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute top-1/2 left-1/2 h-350 w-350 -translate-x-1/2 -translate-y-1/2"
			>
				<div
					className="h-full w-full rounded-full"
					style={{
						background:
							"radial-gradient(circle, rgba(99,102,241,0.24) 0%, rgba(99,102,241,0.1) 50%, transparent 75%)",
					}}
				/>
			</div>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 bg-repeat"
				style={{
					backgroundImage: "radial-gradient(rgba(99,102,241,0.4) 1.2px, transparent 1.2px)",
					backgroundSize: "24px 24px",
					maskImage: "radial-gradient(ellipse at center, black 30%, transparent 70%)",
				}}
			/>
			<div className="relative mx-auto flex max-w-3xl flex-col items-center justify-center text-center">
				<h1
					id="hero-title"
					className="bg-linear-to-r from-indigo-950 to-indigo-600 bg-clip-text font-bold text-6xl text-transparent tracking-tighter motion-safe:animate-hero-heading"
				>
					{title}
				</h1>

				<p className="mt-8 font-extralight text-base text-gray-600 leading-relaxed motion-safe:animate-hero-lead">
					{description}
				</p>
			</div>

			<div className="mt-8 flex items-center justify-center gap-x-2 motion-safe:animate-hero-cta">
				<Link
					href="/signup"
					className="button button--md button--primary group h-11 gap-2 bg-linear-to-r from-indigo-900 to-indigo-600 no-underline motion-safe:transition-[filter] duration-300 hover:brightness-110"
				>
					<span className="font-light text-base text-white">Try it free</span>
					<ArrowRight
						strokeWidth={1.5}
						aria-hidden="true"
						className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
					/>
				</Link>
				<Link
					href="#features"
					className="button button--md button--outline border-indigo-200 bg-indigo-50 text-indigo-600 no-underline transition-[color,background-color,border-color,transform] duration-300 motion-safe:hover:scale-[1.02] hover:border-indigo-600 hover:bg-indigo-100"
				>
					<span className="font-normal text-sm">Learn More</span>
				</Link>
			</div>
		</section>
	)
}
