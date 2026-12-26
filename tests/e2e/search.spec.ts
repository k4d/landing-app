import { expect, test } from "@playwright/test"
import { waitForHydration } from "./helpers"

test.describe("Search", () => {
	test("shortcut focuses the search field and Escape blurs it", async ({ page }) => {
		await page.goto("/")
		await waitForHydration(page, "header")

		const search = page.locator("header").getByRole("searchbox", { name: "Search" })

		await page.keyboard.press("Meta+K")
		await expect(search).toBeFocused()

		await page.keyboard.press("Escape")
		await expect(search).not.toBeFocused()
	})

	test("clear button resets the query", async ({ page }) => {
		await page.goto("/")
		await waitForHydration(page, "header")

		const header = page.locator("header")
		const search = header.getByRole("searchbox", { name: "Search" })

		await search.fill("astro")
		await expect(search).toHaveValue("astro")

		await header.getByRole("button", { name: "Clear search" }).click()
		await expect(search).toHaveValue("")
	})
})
