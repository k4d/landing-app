import { expect, test } from "@playwright/test"
import { waitForHydration } from "./helpers"

const contactIntro = {
	firstName: "Jane",
	lastName: "Doe",
	email: "jane@example.com",
	message: "Hello, I have a project idea.",
}

test.describe("Contact form", () => {
	test("shows validation errors for invalid input", async ({ page }) => {
		await page.goto("/#contact")
		const form = page.locator("#contact-form")
		await form.scrollIntoViewIfNeeded()
		await waitForHydration(page, "#contact-form")

		await form.getByLabel("First name").fill(contactIntro.firstName)
		await form.getByLabel("Last name").fill(contactIntro.lastName)
		await form.getByLabel("Email").fill("not-an-email")
		await form.getByLabel("Message").fill("short")
		await expect(form.getByText("5 of 500 characters (min 10)")).toBeVisible()

		await form.getByRole("button", { name: "Send Message" }).click()

		await expect(form.getByText("Please enter a valid email")).toBeVisible()
		await expect(form.getByText("Message must be at least 10 characters")).toBeVisible()
	})

	test("updates the message character counter", async ({ page }) => {
		await page.goto("/#contact")
		const form = page.locator("#contact-form")
		await form.scrollIntoViewIfNeeded()
		await waitForHydration(page, "#contact-form")

		const message = form.getByLabel("Message")
		await expect(form.getByText("0 of 500 characters (min 10)")).toBeVisible()

		await message.fill(contactIntro.message)
		await expect(
			form.getByText(`${contactIntro.message.length} of 500 characters (min 10)`),
		).toBeVisible()
	})
})
