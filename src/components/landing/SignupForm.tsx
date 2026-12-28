import { Form, Input, Label, TextField } from "@heroui/react"
import { type SyntheticEvent, useState } from "react"
import type { SignupCopy } from "@/data/landing/auth"
import {
	type SignupErrors,
	type SignupField,
	type SignupInput,
	signupSchema,
	toFieldErrors,
} from "@/schemas/auth"
import { AuthFieldError } from "./AuthFieldError"
import { PasswordField } from "./PasswordField"

export const SIGNUP_FORM_ID = "signup-form"

const SIGNUP_FIELDS: readonly SignupField[] = ["email", "password", "confirmPassword"]

interface SignupFormProps {
	readonly copy: SignupCopy
}

export const SignupForm = ({ copy }: SignupFormProps) => {
	const [values, setValues] = useState<SignupInput>({
		email: "",
		password: "",
		confirmPassword: "",
	})
	const [errors, setErrors] = useState<SignupErrors>({})

	const handleChange = (field: SignupField) => (value: string) => {
		setValues((current) => ({ ...current, [field]: value }))

		const fieldsToClear: readonly SignupField[] =
			field === "password" ? ["password", "confirmPassword"] : [field]
		setErrors((current) => {
			if (!fieldsToClear.some((item) => current[item])) return current
			const next = { ...current }
			for (const item of fieldsToClear) delete next[item]
			return next
		})
	}

	const validateField = (field: SignupField) => {
		// Do not validate empty fields on blur; errors for empty fields appear on submit.
		if (values[field].length === 0) return
		const result = signupSchema.safeParse(values)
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
		const result = signupSchema.safeParse(values)
		if (!result.success) {
			const fieldErrors = toFieldErrors(result.error, SIGNUP_FIELDS)
			setErrors(fieldErrors)
			const firstInvalidField = SIGNUP_FIELDS.find((field) => fieldErrors[field])
			if (firstInvalidField) {
				event.currentTarget
					.querySelector<HTMLInputElement>(`[name="${firstInvalidField}"]`)
					?.focus()
			}
			return
		}
		setErrors({})
		// UI-only stage: credentials are not sent until authentication is wired up.
	}

	return (
		<Form
			id={SIGNUP_FORM_ID}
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

			<PasswordField
				autoComplete="new-password"
				description={copy.passwordDescription}
				error={errors.password}
				hideLabel={copy.passwordToggle.hide}
				label={copy.passwordLabel}
				name="password"
				placeholder={copy.passwordPlaceholder}
				showLabel={copy.passwordToggle.show}
				value={values.password}
				onBlur={() => validateField("password")}
				onChange={handleChange("password")}
			/>

			<PasswordField
				autoComplete="new-password"
				error={errors.confirmPassword}
				hideLabel={copy.passwordToggle.hide}
				label={copy.confirmPasswordLabel}
				name="confirmPassword"
				placeholder={copy.confirmPasswordPlaceholder}
				showLabel={copy.passwordToggle.show}
				value={values.confirmPassword}
				onBlur={() => validateField("confirmPassword")}
				onChange={handleChange("confirmPassword")}
			/>
		</Form>
	)
}
