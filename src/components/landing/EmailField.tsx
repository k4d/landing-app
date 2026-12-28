import { Input, Label, TextField } from "@heroui/react"
import { AuthFieldError } from "./AuthFieldError"

interface EmailFieldProps {
	readonly autoComplete: string
	readonly error?: string
	readonly label: string
	readonly onBlur: () => void
	readonly onChange: (value: string) => void
	readonly placeholder: string
	readonly value: string
}

export const EmailField = ({
	autoComplete,
	error,
	label,
	onBlur,
	onChange,
	placeholder,
	value,
}: EmailFieldProps) => {
	return (
		<TextField
			isRequired
			isInvalid={Boolean(error)}
			name="email"
			type="email"
			value={value}
			onChange={onChange}
		>
			<Label className="after:hidden!">{label}</Label>
			<Input
				autoCapitalize="none"
				autoComplete={autoComplete}
				autoCorrect="off"
				className="rounded-lg placeholder:text-gray-400"
				inputMode="email"
				placeholder={placeholder}
				spellCheck={false}
				onBlur={onBlur}
			/>
			<AuthFieldError message={error} />
		</TextField>
	)
}
