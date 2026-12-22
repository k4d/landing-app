import { expect, test } from "@playwright/test"
import { waitForHydration } from "./helpers"

test.describe("CTA form", () => {
	test("validates email and shows an error for invalid input", async ({ page }) => {
		await page.goto("/#cta")
		const section = page.locator("#cta")
		await section.scrollIntoViewIfNeeded()
		await waitForHydration(page, "#cta form")

		await section.getByPlaceholder("you@example.com").fill("not-an-email")
		await section.getByRole("button", { name: "Join Waitlist" }).click()

		await expect(section.getByText("Please enter a valid email")).toBeVisible()
	})

	test("submits a valid email without reloading the page", async ({ page }) => {
		const logs: string[] = []
		page.on("console", (message) => logs.push(message.text()))

		await page.goto("/#cta")
		const section = page.locator("#cta")
		await section.scrollIntoViewIfNeeded()
		await waitForHydration(page, "#cta form")

		await section.getByPlaceholder("you@example.com").fill("user@example.com")
		await section.getByRole("button", { name: "Join Waitlist" }).click()

		await expect.poll(() => logs.some((text) => text.includes("Cta submitted:"))).toBe(true)
		await expect(page).toHaveURL(/\/#cta$/)
		await expect(section.getByText("Please enter a valid email")).toHaveCount(0)
	})
})
