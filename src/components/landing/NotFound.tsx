import { Card, Link } from "@heroui/react"
import { ArrowLeft } from "lucide-react"
import type { NotFoundContent } from "@/data/site"

export const NotFound = ({ title, description, backLabel }: NotFoundContent) => {
	return (
		<div className="flex min-h-[60vh] items-center justify-center px-4 py-16">
			<Card
				variant="default"
				className="flex w-full max-w-md flex-col items-center gap-6 rounded-xl border border-gray-200 bg-transparent bg-linear-to-br from-gray-50 to-transparent shadow-none"
			>
				<Card.Header className="flex flex-col items-center gap-2 text-center">
					<h1 className="font-black text-5xl text-gray-300 tracking-tight">404</h1>
					<h2 className="font-bold text-2xl text-gray-800 tracking-tight">{title}</h2>
					<Card.Description className="font-extralight text-base text-gray-600 leading-relaxed">
						{description}
					</Card.Description>
				</Card.Header>
				<Card.Footer>
					<Link
						href="/"
						className="button button--md button--outline group gap-2 font-normal text-sm no-underline hover:no-underline active:no-underline"
					>
						<ArrowLeft
							strokeWidth={1.5}
							className="h-4 w-4 text-indigo-600 transition-transform group-hover:-translate-x-0.5"
						/>
						{backLabel}
					</Link>
				</Card.Footer>
			</Card>
		</div>
	)
}
