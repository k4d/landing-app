import { Form, Input, Label, TextField } from "@heroui/react"
import { type SyntheticEvent, useState } from "react"
import type { ForgotPasswordCopy } from "@/data/landing/auth"
import {
	type ForgotPasswordErrors,
	type ForgotPasswordField,
	type ForgotPasswordInput,
	forgotPasswordSchema,
	toFieldErrors,
} from "@/schemas/auth"
import { AuthFieldError } from "./AuthFieldError"

export const FORGOT_PASSWORD_FORM_ID = "forgot-password-form"

const FORGOT_PASSWORD_FIELDS: readonly ForgotPasswordField[] = ["email"]

interface ForgotPasswordFormProps {
	readonly copy: ForgotPasswordCopy
}

export const ForgotPasswordForm = ({ copy }: ForgotPasswordFormProps) => {
	const [values, setValues] = useState<ForgotPasswordInput>({ email: "" })
	const [errors, setErrors] = useState<ForgotPasswordErrors>({})

	const clearError = (field: ForgotPasswordField) => {
		setErrors((current) => {
			if (!current[field]) return current
			const next = { ...current }
			delete next[field]
			return next
		})
	}

	const handleChange = (field: ForgotPasswordField) => (value: string) => {
		setValues((current) => ({ ...current, [field]: value }))
		clearError(field)
	}

	const validateField = (field: ForgotPasswordField) => {
		// Do not validate empty fields on blur; errors for empty fields appear on submit.
		if (values[field].length === 0) return
		const result = forgotPasswordSchema.safeParse(values)
		const message = result.success
			? undefined
			: result.error.issues.find((issue) => issue.path[0] === field)?.message

		setErrors((current) => {
			if (current[field] === message) return current
			const next = { ...current }
			if (message) next[field] = message
			else delete next[field]
			return next
		})
	}

	const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
		event.preventDefault()
		const result = forgotPasswordSchema.safeParse(values)
		if (!result.success) {
			const fieldErrors = toFieldErrors(result.error, FORGOT_PASSWORD_FIELDS)
			setErrors(fieldErrors)
			const firstInvalidField = FORGOT_PASSWORD_FIELDS.find((field) => fieldErrors[field])
			if (firstInvalidField) {
				event.currentTarget
					.querySelector<HTMLInputElement>(`[name="${firstInvalidField}"]`)
					?.focus()
			}
			return
		}
		setErrors({})
		// UI-only stage: reset requests are not sent until authentication is wired up.
	}

	return (
		<Form
			id={FORGOT_PASSWORD_FORM_ID}
			className="flex flex-col gap-4"
			validationBehavior="aria"
			onSubmit={handleSubmit}
		>
			<TextField
				isRequired
				isInvalid={Boolean(errors.email)}
				name="email"
				type="email"
				value={values.email}
				onChange={handleChange("email")}
			>
				<Label className="after:hidden!">{copy.emailLabel}</Label>
				<Input
					autoCapitalize="none"
					autoComplete="email"
					autoCorrect="off"
					className="rounded-lg placeholder:text-gray-400"
					inputMode="email"
					placeholder={copy.emailPlaceholder}
					spellCheck={false}
					onBlur={() => validateField("email")}
				/>
				<AuthFieldError message={errors.email} />
			</TextField>
		</Form>
	)
}
