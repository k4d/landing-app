import { Link } from "@heroui/react"
import { ArrowRight } from "lucide-react"

export const AuthButtons = () => {
	return (
		<>
			<Link
				href="/login"
				className="button button--md button--outline font-normal text-sm no-underline hover:no-underline active:no-underline"
			>
				Log in
			</Link>
			<Link
				href="/signup"
				className="button button--md button--primary group gap-2 font-normal text-sm no-underline hover:no-underline active:no-underline"
			>
				Start Free
				<ArrowRight
					strokeWidth={1.5}
					className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
				/>
			</Link>
		</>
	)
}
