import { Button, Form } from "@heroui/react"
import type { LoginCopy } from "@/data/landing/auth"
import { useAuthForm } from "@/hooks/useAuthForm"
import { type LoginField, type LoginInput, loginSchema } from "@/schemas/auth"
import { EmailField } from "./EmailField"
import { PasswordField } from "./PasswordField"

export const LOGIN_FORM_ID = "login-form"

const LOGIN_FIELDS: readonly LoginField[] = ["email", "password"]

interface LoginFormProps {
	readonly copy: LoginCopy
	readonly onForgotPassword: () => void
}

export const LoginForm = ({ copy, onForgotPassword }: LoginFormProps) => {
	const { values, errors, handleChange, validateField, handleSubmit } = useAuthForm<LoginInput>({
		schema: loginSchema,
		fields: LOGIN_FIELDS,
		initialValues: { email: "", password: "" },
	})

	return (
		<Form
			id={LOGIN_FORM_ID}
			className="flex flex-col gap-4"
			validationBehavior="aria"
			onSubmit={handleSubmit}
		>
			<EmailField
				autoComplete="username"
				error={errors.email}
				label={copy.emailLabel}
				placeholder={copy.emailPlaceholder}
				value={values.email}
				onBlur={() => validateField("email")}
				onChange={handleChange("email")}
			/>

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
