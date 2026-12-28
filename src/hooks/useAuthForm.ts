import { type SyntheticEvent, useState } from "react"
import type { z } from "zod"
import { toFieldErrors } from "@/schemas/auth"

type FormValues = Record<string, string>
type FormField<TValues extends FormValues> = Extract<keyof TValues, string>

interface UseAuthFormOptions<TValues extends FormValues> {
	readonly schema: z.ZodType<TValues>
	readonly fields: readonly FormField<TValues>[]
	readonly initialValues: TValues
	readonly clearFieldsOnChange?: (field: FormField<TValues>) => readonly FormField<TValues>[]
}

export function useAuthForm<TValues extends FormValues>({
	schema,
	fields,
	initialValues,
	clearFieldsOnChange,
}: UseAuthFormOptions<TValues>) {
	const [values, setValues] = useState<TValues>(initialValues)
	const [errors, setErrors] = useState<Partial<Record<FormField<TValues>, string>>>({})

	const clearErrors = (fieldsToClear: readonly FormField<TValues>[]) => {
		setErrors((current) => {
			if (!fieldsToClear.some((item) => current[item])) return current
			const next = { ...current }
			for (const item of fieldsToClear) delete next[item]
			return next
		})
	}

	const handleChange = (field: FormField<TValues>) => (value: string) => {
		setValues((current) => ({ ...current, [field]: value }))
		clearErrors(clearFieldsOnChange?.(field) ?? [field])
	}

	const validateField = (field: FormField<TValues>) => {
		// Do not validate empty fields on blur; errors for empty fields appear on submit.
		if (values[field].length === 0) return
		const result = schema.safeParse(values)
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
		const result = schema.safeParse(values)
		if (!result.success) {
			const fieldErrors = toFieldErrors(result.error, fields)
			setErrors(fieldErrors)
			const firstInvalidField = fields.find((field) => fieldErrors[field])
			if (firstInvalidField) {
				event.currentTarget
					.querySelector<HTMLInputElement>(`[name="${firstInvalidField}"]`)
					?.focus()
			}
			return
		}
		setErrors({})
		// UI-only stage: forms do not send requests until authentication is wired up.
	}

	return { values, errors, handleChange, validateField, handleSubmit }
}
