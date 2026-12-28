import { Button, Form, Input, Label, TextField } from "@heroui/react"
import { type SyntheticEvent, useState } from "react"
import type { LoginCopy } from "@/data/landing/auth"
import {
	type LoginErrors,
	type LoginField,
	type LoginInput,
	loginSchema,
	toFieldErrors,
} from "@/schemas/auth"
import { AuthFieldError } from "./AuthFieldError"
import { PasswordField } from "./PasswordField"

export const LOGIN_FORM_ID = "login-form"

const LOGIN_FIELDS: readonly LoginField[] = ["email", "password"]

interface LoginFormProps {
	readonly copy: LoginCopy
	readonly onForgotPassword: () => void
}

export const LoginForm = ({ copy, onForgotPassword }: LoginFormProps) => {
	const [values, setValues] = useState<LoginInput>({ email: "", password: "" })
	const [errors, setErrors] = useState<LoginErrors>({})

	const clearError = (field: LoginField) => {
		setErrors((current) => {
			if (!current[field]) return current
			const next = { ...current }
			delete next[field]
			return next
		})
	}

	const handleChange = (field: LoginField) => (value: string) => {
		setValues((current) => ({ ...current, [field]: value }))
		clearError(field)
	}

	const validateField = (field: LoginField) => {
		// Do not validate empty fields on blur; errors for empty fields appear on submit.
		if (values[field].length === 0) return
		const result = loginSchema.safeParse(values)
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
		const result = loginSchema.safeParse(values)
		if (!result.success) {
			const fieldErrors = toFieldErrors(result.error, LOGIN_FIELDS)
			setErrors(fieldErrors)
			const firstInvalidField = LOGIN_FIELDS.find((field) => fieldErrors[field])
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
			id={LOGIN_FORM_ID}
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
					autoComplete="username"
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
				autoComplete="current-password"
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

			<div className="flex justify-end">
				<Button
					type="button"
					variant="ghost"
					size="sm"
					className="h-auto min-h-0 px-1.5 py-0 font-light text-indigo-700 text-sm underline-offset-4 hover:bg-transparent hover:underline active:bg-transparent data-[pressed=true]:bg-transparent"
					onPress={onForgotPassword}
				>
					{copy.forgotPasswordLabel}
				</Button>
			</div>
		</Form>
	)
}
