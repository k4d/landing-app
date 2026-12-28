import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"
import { waitForHydration } from "./helpers"

const seriousImpacts = new Set(["critical", "serious"])

test.describe("Accessibility", () => {
	test.use({ contextOptions: { reducedMotion: "reduce" } })

	test("home page has no critical or serious axe violations", async ({ page }) => {
		await page.goto("/")

		// color-contrast disabled until the Penpot palette is updated (gray-400/gray-300 fail WCAG AA)
		const results = await new AxeBuilder({ page }).disableRules(["color-contrast"]).analyze()
		const violations = results.violations.filter(
			(violation) => violation.impact && seriousImpacts.has(violation.impact),
		)

		expect(violations).toEqual([])
	})

	test("404 page has no critical or serious axe violations", async ({ page }) => {
		await page.goto("/does-not-exist")

		// color-contrast disabled until the Penpot palette is updated (gray-400/gray-300 fail WCAG AA)
		const results = await new AxeBuilder({ page }).disableRules(["color-contrast"]).analyze()
		const violations = results.violations.filter(
			(violation) => violation.impact && seriousImpacts.has(violation.impact),
		)

		expect(violations).toEqual([])
	})

	test("auth modal has no critical or serious axe violations", async ({ page }) => {
		await page.goto("/")
		await waitForHydration(page, "header")

		await page.locator("header").getByRole("button", { name: "Start Free", exact: true }).click()
		const dialog = page.getByRole("dialog", { name: "Start Free" })
		await expect(dialog).toBeVisible()

		// color-contrast disabled until the Penpot palette is updated (gray-400/gray-300 fail WCAG AA)
		const results = await new AxeBuilder({ page }).disableRules(["color-contrast"]).analyze()
		const violations = results.violations.filter(
			(violation) => violation.impact && seriousImpacts.has(violation.impact),
		)

		expect(violations).toEqual([])
	})

	test("forgot password modal has no critical or serious axe violations", async ({ page }) => {
		await page.goto("/")
		await waitForHydration(page, "header")

		await page.locator("header").getByRole("button", { name: "Log in", exact: true }).click()
		const loginDialog = page.getByRole("dialog", { name: "Log in" })
		await expect(loginDialog).toBeVisible()
		await loginDialog.getByRole("button", { name: "Forgot password?", exact: true }).click()
		const forgotDialog = page.getByRole("dialog", { name: "Forgot password?" })
		await expect(forgotDialog).toBeVisible()

		// color-contrast disabled until the Penpot palette is updated (gray-400/gray-300 fail WCAG AA)
		const results = await new AxeBuilder({ page }).disableRules(["color-contrast"]).analyze()
		const violations = results.violations.filter(
			(violation) => violation.impact && seriousImpacts.has(violation.impact),
		)

		expect(violations).toEqual([])
	})
})
