import { FieldError } from "@heroui/react"

interface AuthFieldErrorProps {
	readonly message?: string
}

export const AuthFieldError = ({ message }: AuthFieldErrorProps) => {
	if (!message) return null

	return (
		<span role="alert">
			<FieldError>{message}</FieldError>
		</span>
	)
}
