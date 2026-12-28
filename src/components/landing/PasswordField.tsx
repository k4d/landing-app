import { Button, Description, FieldError, InputGroup, Label, TextField } from "@heroui/react"
import { Eye, EyeOff } from "lucide-react"
import { useState } from "react"

interface PasswordFieldProps {
	readonly autoComplete: string
	readonly description?: string
	readonly error?: string
	readonly hideLabel: string
	readonly label: string
	readonly name: string
	readonly onBlur: () => void
	readonly onChange: (value: string) => void
	readonly placeholder: string
	readonly showLabel: string
	readonly value: string
}

export const PasswordField = ({
	autoComplete,
	description,
	error,
	hideLabel,
	label,
	name,
	onBlur,
	onChange,
	placeholder,
	showLabel,
	value,
}: PasswordFieldProps) => {
	const [isVisible, setIsVisible] = useState(false)

	return (
		<TextField isRequired isInvalid={Boolean(error)} name={name} value={value} onChange={onChange}>
			<Label className="after:hidden!">{label}</Label>
			<InputGroup fullWidth className="rounded-lg">
				<InputGroup.Input
					autoComplete={autoComplete}
					className="rounded-s-lg placeholder:text-gray-400"
					placeholder={placeholder}
					type={isVisible ? "text" : "password"}
					onBlur={onBlur}
				/>
				<InputGroup.Suffix className="border-0 pe-0">
					<Button
						isIconOnly
						type="button"
						size="sm"
						variant="ghost"
						aria-label={isVisible ? hideLabel : showLabel}
						className="bg-transparent text-gray-500 hover:bg-transparent hover:text-gray-700 active:bg-transparent data-[pressed=true]:bg-transparent"
						onPress={() => setIsVisible((visible) => !visible)}
					>
						{isVisible ? (
							<EyeOff aria-hidden="true" className="size-4" strokeWidth={1.5} />
						) : (
							<Eye aria-hidden="true" className="size-4" strokeWidth={1.5} />
						)}
					</Button>
				</InputGroup.Suffix>
			</InputGroup>
			{description ? <Description>{description}</Description> : null}
			<FieldError>{error}</FieldError>
		</TextField>
	)
}
