import { z } from "zod"
import { auth } from "@/data/landing/auth"

const { errors } = auth

export const PASSWORD_MAX_LENGTH = 128

const emailSchema = z
	.string()
	.trim()
	.min(1, errors.emailRequired)
	.max(254, errors.emailInvalid)
	.pipe(z.email(errors.emailInvalid))

export const forgotPasswordSchema = z.object({
	email: emailSchema,
})

export const loginSchema = z.object({
	email: emailSchema,
	password: z
		.string()
		.min(1, errors.passwordRequired)
		.max(PASSWORD_MAX_LENGTH, errors.passwordTooLong),
})

export const signupSchema = z
	.object({
		email: emailSchema,
		password: z
			.string()
			.min(1, errors.passwordRequired)
			.min(8, errors.passwordTooShort)
			.max(PASSWORD_MAX_LENGTH, errors.passwordTooLong),
		confirmPassword: z.string().min(1, errors.confirmPasswordRequired),
	})
	.superRefine((values, ctx) => {
		if (values.confirmPassword && values.password !== values.confirmPassword) {
			ctx.addIssue({
				code: "custom",
				path: ["confirmPassword"],
				message: errors.confirmPasswordMismatch,
			})
		}
	})

export type LoginInput = z.infer<typeof loginSchema>
export type SignupInput = z.infer<typeof signupSchema>
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>
export type LoginField = keyof LoginInput
export type SignupField = keyof SignupInput
export type ForgotPasswordField = keyof ForgotPasswordInput
export type LoginErrors = Partial<Record<LoginField, string>>
export type SignupErrors = Partial<Record<SignupField, string>>
export type ForgotPasswordErrors = Partial<Record<ForgotPasswordField, string>>

export function toFieldErrors<T extends string>(
	error: z.ZodError,
	fields: readonly T[],
): Partial<Record<T, string>> {
	const fieldErrors: Partial<Record<T, string>> = {}
	for (const issue of error.issues) {
		const field = issue.path[0]
		if (typeof field === "string" && fields.includes(field as T)) {
			const key = field as T
			fieldErrors[key] ??= issue.message
		}
	}
	return fieldErrors
}
