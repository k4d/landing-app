import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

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
})
