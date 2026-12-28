import { Form } from "@heroui/react"
import type { ForgotPasswordCopy } from "@/data/landing/auth"
import { useAuthForm } from "@/hooks/useAuthForm"
import {
	type ForgotPasswordField,
	type ForgotPasswordInput,
	forgotPasswordSchema,
} from "@/schemas/auth"
import { EmailField } from "./EmailField"

export const FORGOT_PASSWORD_FORM_ID = "forgot-password-form"

const FORGOT_PASSWORD_FIELDS: readonly ForgotPasswordField[] = ["email"]

interface ForgotPasswordFormProps {
	readonly copy: ForgotPasswordCopy
}

export const ForgotPasswordForm = ({ copy }: ForgotPasswordFormProps) => {
	const { values, errors, handleChange, validateField, handleSubmit } =
		useAuthForm<ForgotPasswordInput>({
			schema: forgotPasswordSchema,
			fields: FORGOT_PASSWORD_FIELDS,
			initialValues: { email: "" },
		})

	return (
		<Form
			id={FORGOT_PASSWORD_FORM_ID}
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
		</Form>
	)
}
