import { Form } from "@heroui/react"
import type { SignupCopy } from "@/data/landing/auth"
import { useAuthForm } from "@/hooks/useAuthForm"
import { type SignupField, type SignupInput, signupSchema } from "@/schemas/auth"
import { EmailField } from "./EmailField"
import { PasswordField } from "./PasswordField"

export const SIGNUP_FORM_ID = "signup-form"

const SIGNUP_FIELDS: readonly SignupField[] = ["email", "password", "confirmPassword"]

const getSignupFieldsToClear = (field: SignupField): readonly SignupField[] =>
	field === "password" ? ["password", "confirmPassword"] : [field]

interface SignupFormProps {
	readonly copy: SignupCopy
}

export const SignupForm = ({ copy }: SignupFormProps) => {
	const { values, errors, handleChange, validateField, handleSubmit } = useAuthForm<SignupInput>({
		schema: signupSchema,
		fields: SIGNUP_FIELDS,
		initialValues: { email: "", password: "", confirmPassword: "" },
		clearFieldsOnChange: getSignupFieldsToClear,
	})

	return (
		<Form
			id={SIGNUP_FORM_ID}
			className="flex flex-col gap-4"
			validationBehavior="aria"
			onSubmit={handleSubmit}
		>
			<EmailField
				autoComplete="email"
				error={errors.email}
				label={copy.emailLabel}
				placeholder={copy.emailPlaceholder}
				value={values.email}
				onBlur={() => validateField("email")}
				onChange={handleChange("email")}
			/>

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
