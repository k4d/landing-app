import { Button } from "@heroui/react"
import { ArrowRight, LogIn } from "lucide-react"
import { useState } from "react"
import { type AuthMode, auth } from "@/data/landing/auth"
import { AuthModal } from "./AuthModal"

export const AuthButtons = () => {
	const [isOpen, setIsOpen] = useState(false)
	const [mode, setMode] = useState<AuthMode>("login")

	const openModal = (nextMode: AuthMode) => {
		setMode(nextMode)
		setIsOpen(true)
	}

	return (
		<>
			<Button
				variant="outline"
				size="md"
				className="gap-2 font-normal text-sm"
				onPress={() => openModal("login")}
			>
				<LogIn aria-hidden="true" strokeWidth={1.5} className="h-4 w-4" />
				{auth.triggers.login}
			</Button>
			<Button
				variant="primary"
				size="md"
				className="group gap-2 font-normal text-sm"
				onPress={() => openModal("signup")}
			>
				{auth.triggers.signup}
				<ArrowRight
					aria-hidden="true"
					strokeWidth={1.5}
					className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
				/>
			</Button>

			<AuthModal isOpen={isOpen} mode={mode} onModeChange={setMode} onOpenChange={setIsOpen} />
		</>
	)
}
