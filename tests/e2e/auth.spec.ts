import { expect, type Page, test } from "@playwright/test"
import { waitForHydration } from "./helpers"

async function openAuthDialog(page: Page, triggerName: "Log in" | "Start Free") {
	await page.goto("/")
	await waitForHydration(page, "header")
	await page.locator("header").getByRole("button", { name: triggerName, exact: true }).click()
	return page.getByRole("dialog", { name: triggerName })
}

test.describe("Auth modal", () => {
	test("opens login and signup dialogs with the expected fields", async ({ page }) => {
		const loginDialog = await openAuthDialog(page, "Log in")

		await expect(loginDialog).toBeVisible()
		const loginEmail = loginDialog.getByLabel("Email", { exact: true })
		await expect(loginEmail).toBeFocused()
		await expect(loginEmail).toHaveAttribute("autocomplete", "username")
		await expect(loginEmail).toHaveAttribute("autocapitalize", "none")
		await expect(loginEmail).toHaveAttribute("autocorrect", "off")
		await expect(loginEmail).toHaveAttribute("inputmode", "email")
		await expect(loginEmail).toHaveAttribute("spellcheck", "false")

		const loginPassword = loginDialog.getByLabel("Password", { exact: true })
		await expect(loginPassword).toHaveAttribute("autocomplete", "current-password")
		await expect(loginPassword).toHaveAttribute("autocapitalize", "none")
		await expect(loginPassword).toHaveAttribute("autocorrect", "off")
		await expect(loginPassword).toHaveAttribute("maxlength", "128")
		await expect(loginPassword).toHaveAttribute("spellcheck", "false")
		await loginDialog.getByRole("button", { name: "Close" }).click()
		await expect(loginDialog).toBeHidden()

		const signupDialog = await openAuthDialog(page, "Start Free")

		await expect(signupDialog).toBeVisible()
		await expect(signupDialog.getByLabel("Name", { exact: true })).toHaveCount(0)
		const signupEmail = signupDialog.getByLabel("Email", { exact: true })
		await expect(signupEmail).toBeFocused()
		await expect(signupEmail).toHaveAttribute("autocomplete", "email")
		const signupPassword = signupDialog.getByLabel("Password", { exact: true })
		await expect(signupPassword).toHaveAttribute("autocomplete", "new-password")
		await expect(signupPassword).toHaveAttribute("maxlength", "128")
		const confirmPassword = signupDialog.getByLabel("Confirm password", { exact: true })
		await expect(confirmPassword).toHaveAttribute("autocomplete", "new-password")
		await expect(confirmPassword).toHaveAttribute("maxlength", "128")
	})

	test("toggles password visibility in login and signup", async ({ page }) => {
		const loginDialog = await openAuthDialog(page, "Log in")
		const loginPassword = loginDialog.getByLabel("Password", { exact: true })

		await expect(loginPassword).toHaveAttribute("type", "password")
		await loginDialog.getByRole("button", { name: "Show password", exact: true }).click()
		await expect(loginPassword).toHaveAttribute("type", "text")
		await expect(
			loginDialog.getByRole("button", { name: "Hide password", exact: true }),
		).toBeVisible()
		await loginDialog.getByRole("button", { name: "Hide password", exact: true }).click()
		await expect(loginPassword).toHaveAttribute("type", "password")

		await loginDialog.getByRole("button", { name: "Close" }).click()
		await expect(loginDialog).toBeHidden()

		const signupDialog = await openAuthDialog(page, "Start Free")
		const password = signupDialog.getByLabel("Password", { exact: true })
		const confirmPassword = signupDialog.getByLabel("Confirm password", { exact: true })
		await password.fill("password123")
		await confirmPassword.fill("password123")
		await expect(
			signupDialog.getByRole("button", { name: "Show password", exact: true }),
		).toHaveCount(2)

		await signupDialog.getByRole("button", { name: "Show password", exact: true }).first().click()
		await expect(password).toHaveAttribute("type", "text")
		await expect(password).toHaveValue("password123")
		await expect(confirmPassword).toHaveAttribute("type", "password")

		await signupDialog.getByRole("button", { name: "Show password", exact: true }).click()
		await expect(password).toHaveAttribute("type", "text")
		await expect(confirmPassword).toHaveAttribute("type", "text")
		await expect(
			signupDialog.getByRole("button", { name: "Hide password", exact: true }),
		).toHaveCount(2)

		await signupDialog.getByRole("button", { name: "Hide password", exact: true }).first().click()
		await expect(password).toHaveAttribute("type", "password")
		await expect(confirmPassword).toHaveAttribute("type", "text")
	})

	test("switches between login and signup and resets fields", async ({ page }) => {
		const loginDialog = await openAuthDialog(page, "Log in")

		await loginDialog.getByLabel("Email", { exact: true }).fill("jane@example.com")
		await loginDialog.getByRole("button", { name: "Start Free", exact: true }).click()

		const signupDialog = page.getByRole("dialog", { name: "Start Free" })
		await expect(signupDialog).toBeVisible()
		await expect(signupDialog.getByLabel("Email", { exact: true })).toHaveValue("")

		await signupDialog.getByLabel("Email", { exact: true }).fill("jane@example.com")
		await signupDialog.getByRole("button", { name: "Log in", exact: true }).click()

		await expect(page.getByRole("dialog", { name: "Log in" })).toBeVisible()
		await expect(
			page.getByRole("dialog", { name: "Log in" }).getByLabel("Email", { exact: true }),
		).toHaveValue("")
	})

	test("moves focus to the first field when switching forms", async ({ page }) => {
		const loginDialog = await openAuthDialog(page, "Log in")

		await loginDialog.getByRole("button", { name: "Start Free", exact: true }).click()
		const signupDialog = page.getByRole("dialog", { name: "Start Free" })
		await expect(signupDialog).toBeVisible()
		await expect(signupDialog.getByLabel("Email", { exact: true })).toBeFocused()

		await signupDialog.getByRole("button", { name: "Log in", exact: true }).click()
		const loginAgain = page.getByRole("dialog", { name: "Log in" })
		await expect(loginAgain).toBeVisible()
		await expect(loginAgain.getByLabel("Email", { exact: true })).toBeFocused()

		await loginAgain.getByRole("button", { name: "Forgot password?", exact: true }).click()
		const forgotDialog = page.getByRole("dialog", { name: "Forgot password?" })
		await expect(forgotDialog).toBeVisible()
		await expect(forgotDialog.getByLabel("Email", { exact: true })).toBeFocused()

		await forgotDialog.getByRole("button", { name: "Log in", exact: true }).click()
		const loginFromForgot = page.getByRole("dialog", { name: "Log in" })
		await expect(loginFromForgot).toBeVisible()
		await expect(loginFromForgot.getByLabel("Email", { exact: true })).toBeFocused()
	})

	test("switches to forgot password from login and resets fields", async ({ page }) => {
		const loginDialog = await openAuthDialog(page, "Log in")

		await loginDialog.getByLabel("Email", { exact: true }).fill("jane@example.com")
		await loginDialog.getByRole("button", { name: "Forgot password?", exact: true }).click()

		const forgotDialog = page.getByRole("dialog", { name: "Forgot password?" })
		await expect(forgotDialog).toBeVisible()
		await expect(forgotDialog.getByLabel("Email", { exact: true })).toHaveValue("")
		await expect(forgotDialog.getByLabel("Email", { exact: true })).toHaveAttribute(
			"autocomplete",
			"email",
		)
		await expect(forgotDialog.getByLabel("Password", { exact: true })).toHaveCount(0)

		await forgotDialog.getByLabel("Email", { exact: true }).fill("jane@example.com")
		await forgotDialog.getByRole("button", { name: "Log in", exact: true }).click()

		const loginAgain = page.getByRole("dialog", { name: "Log in" })
		await expect(loginAgain).toBeVisible()
		await expect(loginAgain.getByLabel("Email", { exact: true })).toHaveValue("")
	})

	test("validates forgot password email after typing or submit", async ({ page }) => {
		const loginDialog = await openAuthDialog(page, "Log in")
		await loginDialog.getByRole("button", { name: "Forgot password?", exact: true }).click()
		const dialog = page.getByRole("dialog", { name: "Forgot password?" })
		await expect(dialog).toBeVisible()

		const requests: string[] = []
		page.on("request", (request) => {
			if (request.method() !== "GET") {
				requests.push(`${request.method()} ${request.url()}`)
			}
		})

		const email = dialog.getByLabel("Email", { exact: true })
		await expect(email).toHaveAttribute("inputmode", "email")
		await expect(email).toHaveAttribute("autocapitalize", "none")
		await email.click()
		await email.blur()
		await expect(dialog.getByText("Please enter your email")).toBeHidden()

		await dialog.getByRole("button", { name: "Send reset link", exact: true }).click()
		await expect(email).toBeFocused()
		await expect(dialog.getByRole("alert")).toHaveText("Please enter your email")

		await email.fill("not-an-email")
		await expect(dialog.getByText("Please enter your email")).toBeHidden()
		await email.blur()
		await expect(dialog.getByText("Please enter a valid email")).toBeVisible()

		await email.fill("")
		await email.blur()
		await expect(dialog.getByText("Please enter a valid email")).toBeHidden()
		await expect(dialog.getByText("Please enter your email")).toBeHidden()

		await email.fill("jane@example.com")
		await dialog.getByRole("button", { name: "Send reset link", exact: true }).click()
		await expect(dialog.getByText("Please enter a valid email")).toBeHidden()
		await expect(dialog.locator('[role="alert"]')).toHaveCount(0)
		expect(requests).toEqual([])
	})

	test("does not validate focused-only fields and validates after typing or submit", async ({
		page,
	}) => {
		const dialog = await openAuthDialog(page, "Log in")

		await dialog.getByLabel("Email", { exact: true }).click()
		await dialog.getByLabel("Password", { exact: true }).click()
		await expect(dialog.getByText("Please enter your email")).toBeHidden()
		await expect(dialog.getByText("Please enter your password")).toBeHidden()

		await dialog.getByRole("button", { name: "Log in", exact: true }).click()
		await expect(dialog.getByText("Please enter your email")).toBeVisible()
		await expect(dialog.getByText("Please enter your password")).toBeVisible()
		await expect(dialog.getByLabel("Email", { exact: true })).toBeFocused()
		await expect(dialog.getByRole("alert")).toHaveCount(2)

		await dialog.getByLabel("Email", { exact: true }).fill("jane@example.com")
		await dialog.getByRole("button", { name: "Log in", exact: true }).click()
		await expect(dialog.getByLabel("Password", { exact: true })).toBeFocused()
		await expect(dialog.getByRole("alert")).toHaveCount(1)
		await expect(dialog.getByRole("alert")).toHaveText("Please enter your password")

		await dialog.getByLabel("Email", { exact: true }).fill("not-an-email")
		await expect(dialog.getByText("Please enter your email")).toBeHidden()
		await dialog.getByLabel("Password", { exact: true }).fill("secret")
		await expect(dialog.getByText("Please enter your password")).toBeHidden()

		await dialog.getByLabel("Email", { exact: true }).fill("")
		await dialog.getByLabel("Password", { exact: true }).click()
		await expect(dialog.getByText("Please enter your email")).toBeHidden()

		await dialog.getByLabel("Email", { exact: true }).fill("not-an-email")
		await dialog.getByLabel("Password", { exact: true }).click()
		await expect(dialog.getByText("Please enter a valid email")).toBeVisible()
		await expect(dialog.getByText("Please enter your password")).toBeHidden()
	})

	test("validates signup fields", async ({ page }) => {
		const dialog = await openAuthDialog(page, "Start Free")

		await dialog.getByLabel("Email", { exact: true }).click()
		await dialog.getByLabel("Password", { exact: true }).click()
		await dialog.getByLabel("Confirm password", { exact: true }).click()
		await expect(dialog.getByText("Please enter your email")).toBeHidden()
		await expect(dialog.getByText("Please enter your password")).toBeHidden()
		await expect(dialog.getByText("Please confirm your password")).toBeHidden()

		await dialog.getByRole("button", { name: "Start Free", exact: true }).click()
		await expect(dialog.getByText("Please enter your email")).toBeVisible()
		await expect(dialog.getByText("Please enter your password")).toBeVisible()
		await expect(dialog.getByText("Please confirm your password")).toBeVisible()
		await expect(dialog.getByLabel("Email", { exact: true })).toBeFocused()
		await expect(dialog.getByRole("alert")).toHaveCount(3)

		await dialog.getByLabel("Email", { exact: true }).fill("jane@example.com")
		await dialog.getByLabel("Email", { exact: true }).fill("")
		await dialog.getByLabel("Email", { exact: true }).blur()
		await expect(dialog.getByText("Please enter your email")).toBeHidden()

		await dialog.getByLabel("Email", { exact: true }).fill("jane@example.com")
		await dialog.getByLabel("Password", { exact: true }).fill("short")
		await dialog.getByLabel("Confirm password", { exact: true }).fill("different")
		await dialog.getByRole("button", { name: "Start Free", exact: true }).click()
		await expect(dialog.getByText("Password must be at least 8 characters")).toBeVisible()
		await expect(dialog.getByText("Passwords do not match")).toBeVisible()

		await dialog.getByLabel("Password", { exact: true }).fill("password123")
		await dialog.getByLabel("Confirm password", { exact: true }).fill("password321")
		await dialog.getByRole("button", { name: "Start Free", exact: true }).click()
		await expect(dialog.getByText("Password must be at least 8 characters")).toBeHidden()
		await expect(dialog.getByText("Passwords do not match")).toBeVisible()

		await dialog.getByLabel("Confirm password", { exact: true }).fill("password123")
		await dialog.getByRole("button", { name: "Start Free", exact: true }).click()
		await expect(dialog.getByText("Passwords do not match")).toBeHidden()
	})

	test("valid submit does not send a request or show a success state", async ({ page }) => {
		const dialog = await openAuthDialog(page, "Log in")

		const requests: string[] = []
		page.on("request", (request) => {
			if (request.method() !== "GET") {
				requests.push(`${request.method()} ${request.url()}`)
			}
		})

		await dialog.getByLabel("Email", { exact: true }).fill("jane@example.com")
		await dialog.getByLabel("Password", { exact: true }).fill("secret")
		await dialog.getByRole("button", { name: "Log in", exact: true }).click()

		await expect(dialog).toBeVisible()
		await expect(page).toHaveURL("/")
		await expect(dialog.locator('[role="alert"]')).toHaveCount(0)
		expect(requests).toEqual([])
	})

	test("submits login with Enter and focuses the first invalid field", async ({ page }) => {
		const dialog = await openAuthDialog(page, "Log in")
		const requests: string[] = []
		page.on("request", (request) => {
			if (request.method() !== "GET") {
				requests.push(`${request.method()} ${request.url()}`)
			}
		})

		const email = dialog.getByLabel("Email", { exact: true })
		const password = dialog.getByLabel("Password", { exact: true })

		await email.press("Enter")
		await expect(dialog.getByText("Please enter your email")).toBeVisible()
		await expect(dialog.getByText("Please enter your password")).toBeVisible()
		await expect(email).toBeFocused()
		await expect(dialog.getByRole("alert")).toHaveCount(2)

		await email.fill("jane@example.com")
		await password.fill("secret")
		await password.press("Enter")
		await expect(dialog).toBeVisible()
		await expect(page).toHaveURL("/")
		await expect(dialog.getByRole("alert")).toHaveCount(0)
		expect(requests).toEqual([])
	})

	test("submits signup and forgot password forms with Enter", async ({ page }) => {
		const signupDialog = await openAuthDialog(page, "Start Free")
		const signupEmail = signupDialog.getByLabel("Email", { exact: true })

		await signupEmail.press("Enter")
		await expect(signupDialog.getByText("Please enter your email")).toBeVisible()
		await expect(signupDialog.getByText("Please enter your password")).toBeVisible()
		await expect(signupDialog.getByText("Please confirm your password")).toBeVisible()
		await expect(signupEmail).toBeFocused()
		await expect(signupDialog.getByRole("alert")).toHaveCount(3)

		await signupEmail.fill("jane@example.com")
		await signupDialog.getByLabel("Password", { exact: true }).fill("password123")
		const confirmPassword = signupDialog.getByLabel("Confirm password", { exact: true })
		await confirmPassword.fill("password123")
		await confirmPassword.press("Enter")
		await expect(signupDialog.getByRole("alert")).toHaveCount(0)

		await signupDialog.getByRole("button", { name: "Close" }).click()
		await expect(signupDialog).toBeHidden()

		const loginDialog = await openAuthDialog(page, "Log in")
		await loginDialog.getByRole("button", { name: "Forgot password?", exact: true }).click()
		const forgotDialog = page.getByRole("dialog", { name: "Forgot password?" })
		await expect(forgotDialog).toBeVisible()
		const forgotEmail = forgotDialog.getByLabel("Email", { exact: true })

		await forgotEmail.press("Enter")
		await expect(forgotDialog.getByText("Please enter your email")).toBeVisible()
		await expect(forgotEmail).toBeFocused()
		await expect(forgotDialog.getByRole("alert")).toHaveText("Please enter your email")

		await forgotEmail.fill("jane@example.com")
		await forgotEmail.press("Enter")
		await expect(forgotDialog.getByRole("alert")).toHaveCount(0)
	})

	test("closes on Escape, close button, and backdrop and restores focus", async ({ page }) => {
		await page.goto("/")
		await waitForHydration(page, "header")

		const trigger = page.locator("header").getByRole("button", { name: "Log in", exact: true })
		const dialog = page.getByRole("dialog", { name: "Log in" })

		await trigger.click()
		await expect(dialog).toBeVisible()
		await page.keyboard.press("Escape")
		await expect(dialog).toBeHidden()
		await expect(trigger).toBeFocused()

		await trigger.click()
		await expect(dialog).toBeVisible()
		await dialog.getByRole("button", { name: "Close" }).click()
		await expect(dialog).toBeHidden()
		await expect(trigger).toBeFocused()

		await trigger.click()
		await expect(dialog).toBeVisible()
		await page.mouse.click(10, 10)
		await expect(dialog).toBeHidden()
		await expect(trigger).toBeFocused()
	})

	test("traps keyboard focus inside the dialog", async ({ page }) => {
		const dialog = await openAuthDialog(page, "Log in")
		await expect(dialog).toBeVisible()

		const isFocusInsideDialog = () =>
			page.evaluate(() => {
				const active = document.activeElement
				return Boolean(active?.closest('[role="dialog"]'))
			})

		for (let index = 0; index < 10; index++) {
			await page.keyboard.press("Tab")
			expect(await isFocusInsideDialog()).toBe(true)
		}

		for (let index = 0; index < 10; index++) {
			await page.keyboard.press("Shift+Tab")
			expect(await isFocusInsideDialog()).toBe(true)
		}
	})
})
