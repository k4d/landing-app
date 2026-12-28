export type AuthMode = "login" | "signup" | "forgotPassword"

export interface AuthErrors {
	readonly emailRequired: string
	readonly emailInvalid: string
	readonly passwordRequired: string
	readonly passwordTooShort: string
	readonly passwordTooLong: string
	readonly confirmPasswordRequired: string
	readonly confirmPasswordMismatch: string
}

export interface AuthFormCopy {
	readonly heading: string
	readonly description: string
	readonly submitLabel: string
	readonly switchPrompt: string
	readonly switchLabel: string
}

export interface PasswordToggleCopy {
	readonly show: string
	readonly hide: string
}

export interface LoginCopy extends AuthFormCopy {
	readonly emailLabel: string
	readonly emailPlaceholder: string
	readonly passwordLabel: string
	readonly passwordPlaceholder: string
	readonly passwordToggle: PasswordToggleCopy
	readonly forgotPasswordLabel: string
}

export interface ForgotPasswordCopy extends AuthFormCopy {
	readonly emailLabel: string
	readonly emailPlaceholder: string
}

export interface SignupCopy extends AuthFormCopy {
	readonly emailLabel: string
	readonly emailPlaceholder: string
	readonly passwordLabel: string
	readonly passwordPlaceholder: string
	readonly passwordDescription: string
	readonly passwordToggle: PasswordToggleCopy
	readonly confirmPasswordLabel: string
	readonly confirmPasswordPlaceholder: string
}

export interface AuthCopy {
	readonly triggers: {
		readonly login: string
		readonly signup: string
	}
	readonly login: LoginCopy
	readonly signup: SignupCopy
	readonly forgotPassword: ForgotPasswordCopy
	readonly errors: AuthErrors
}

const passwordToggle = {
	show: "Show password",
	hide: "Hide password",
} as const

export const auth = {
	triggers: {
		login: "Log in",
		signup: "Start Free",
	},
	login: {
		heading: "Log in",
		description: "Welcome back! Log in to continue building.",
		emailLabel: "Email",
		emailPlaceholder: "you@example.com",
		passwordLabel: "Password",
		passwordPlaceholder: "Enter your password",
		passwordToggle,
		forgotPasswordLabel: "Forgot password?",
		submitLabel: "Log in",
		switchPrompt: "Don't have an account?",
		switchLabel: "Start Free",
	},
	signup: {
		heading: "Start Free",
		description: "Create your account and ship your next idea faster.",
		emailLabel: "Email",
		emailPlaceholder: "you@example.com",
		passwordLabel: "Password",
		passwordPlaceholder: "Create a password",
		passwordDescription: "Use at least 8 characters.",
		passwordToggle,
		confirmPasswordLabel: "Confirm password",
		confirmPasswordPlaceholder: "Repeat your password",
		submitLabel: "Start Free",
		switchPrompt: "Already have an account?",
		switchLabel: "Log in",
	},
	forgotPassword: {
		heading: "Forgot password?",
		description: "Enter your email and we'll send you a link to reset your password.",
		emailLabel: "Email",
		emailPlaceholder: "you@example.com",
		submitLabel: "Send reset link",
		switchPrompt: "Remember your password?",
		switchLabel: "Log in",
	},
	errors: {
		emailRequired: "Please enter your email",
		emailInvalid: "Please enter a valid email",
		passwordRequired: "Please enter your password",
		passwordTooShort: "Password must be at least 8 characters",
		passwordTooLong: "Password must be 128 characters or fewer",
		confirmPasswordRequired: "Please confirm your password",
		confirmPasswordMismatch: "Passwords do not match",
	},
} as const satisfies AuthCopy
