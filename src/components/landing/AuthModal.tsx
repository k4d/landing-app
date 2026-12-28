import { Button, Modal } from "@heroui/react"
import { ArrowRight, X } from "lucide-react"
import { useEffect, useRef } from "react"
import { type AuthFormCopy, type AuthMode, auth } from "@/data/landing/auth"
import { FORGOT_PASSWORD_FORM_ID, ForgotPasswordForm } from "./ForgotPasswordForm"
import { LOGIN_FORM_ID, LoginForm } from "./LoginForm"
import { SIGNUP_FORM_ID, SignupForm } from "./SignupForm"

interface AuthModeConfig {
	readonly copy: AuthFormCopy
	readonly formId: string
	readonly switchMode: AuthMode
}

const MODE_CONFIG: Record<AuthMode, AuthModeConfig> = {
	login: { copy: auth.login, formId: LOGIN_FORM_ID, switchMode: "signup" },
	signup: { copy: auth.signup, formId: SIGNUP_FORM_ID, switchMode: "login" },
	forgotPassword: {
		copy: auth.forgotPassword,
		formId: FORGOT_PASSWORD_FORM_ID,
		switchMode: "login",
	},
}

interface AuthModalProps {
	readonly isOpen: boolean
	readonly mode: AuthMode
	readonly onModeChange: (mode: AuthMode) => void
	readonly onOpenChange: (isOpen: boolean) => void
}

export const AuthModal = ({ isOpen, mode, onModeChange, onOpenChange }: AuthModalProps) => {
	const { copy, formId, switchMode } = MODE_CONFIG[mode]
	const bodyRef = useRef<HTMLDivElement>(null)

	useEffect(() => {
		if (!isOpen) return

		const frame = requestAnimationFrame(() => {
			bodyRef.current?.querySelector<HTMLInputElement>(`#${formId} input`)?.focus()
		})

		return () => cancelAnimationFrame(frame)
	}, [isOpen, formId])

	return (
		<Modal.Backdrop isOpen={isOpen} onOpenChange={onOpenChange} variant="blur">
			<Modal.Container placement="center">
				<Modal.Dialog className="rounded-lg sm:max-w-100">
					<Modal.CloseTrigger className="rounded-none bg-transparent text-gray-500 hover:bg-transparent hover:text-gray-800 data-[hovered=true]:bg-transparent data-[pressed=true]:bg-transparent">
						<X aria-hidden="true" strokeWidth={1.25} className="size-5" />
					</Modal.CloseTrigger>
					<Modal.Header>
						<Modal.Heading className="pr-8 font-semibold text-gray-900 text-lg tracking-tight">
							{copy.heading}
						</Modal.Heading>
						<p className="mt-3 text-gray-600 text-sm">{copy.description}</p>
					</Modal.Header>

					<Modal.Body ref={bodyRef}>
						{mode === "login" && (
							<LoginForm
								key="login"
								copy={auth.login}
								onForgotPassword={() => onModeChange("forgotPassword")}
							/>
						)}
						{mode === "signup" && <SignupForm key="signup" copy={auth.signup} />}
						{mode === "forgotPassword" && (
							<ForgotPasswordForm key="forgotPassword" copy={auth.forgotPassword} />
						)}
					</Modal.Body>

					<Modal.Footer className="flex-col items-center gap-3">
						<Button
							type="submit"
							form={formId}
							variant="primary"
							size="md"
							className="group gap-2 font-normal text-sm"
						>
							{copy.submitLabel}
							<ArrowRight
								aria-hidden="true"
								strokeWidth={1.5}
								className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
							/>
						</Button>

						<div className="flex items-center justify-center gap-1 text-gray-600 text-sm">
							<span>{copy.switchPrompt}</span>
							<Button
								type="button"
								variant="ghost"
								size="sm"
								className="h-auto min-h-0 px-1.5 py-0 font-semibold text-indigo-700 text-sm underline-offset-4 hover:bg-transparent hover:underline active:bg-transparent data-[pressed=true]:bg-transparent"
								onPress={() => onModeChange(switchMode)}
							>
								{copy.switchLabel}
							</Button>
						</div>
					</Modal.Footer>
				</Modal.Dialog>
			</Modal.Container>
		</Modal.Backdrop>
	)
}
