import { expect, type Page, test } from "@playwright/test"

const navItems = [
	{ label: "Products", hash: "#products" },
	{ label: "Features", hash: "#features" },
	{ label: "About Us", hash: "#about" },
	{ label: "Contact Us", hash: "#contact" },
	{ label: "Docs", hash: "#docs" },
]

async function expectAnchorNavigation(page: Page) {
	for (const item of navItems) {
		const link = page.locator("header").getByRole("link", { name: item.label, exact: true })
		await expect(link).toHaveAttribute("href", `/${item.hash}`)

		await link.click()
		await expect(page).toHaveURL(new RegExp(`/${item.hash}$`))
		await expect(page.locator(item.hash)).toBeInViewport()
	}
}

test.describe("Navigation", () => {
	test("header anchors scroll to sections on the home page", async ({ page }) => {
		await page.goto("/")
		await expectAnchorNavigation(page)
	})

	test("404 page renders and returns home", async ({ page }) => {
		const response = await page.goto("/does-not-exist")

		expect(response?.status()).toBe(404)
		await expect(page).toHaveTitle("Landing App: Page not found")
		await expect(page.getByRole("heading", { name: "404" })).toBeVisible()
		await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible()

		await page.getByRole("link", { name: "Go back home" }).click()
		await expect(page).toHaveURL("/")
		await expect(page.locator("#hero")).toBeVisible()
	})

	test("header anchors work from the 404 page", async ({ page }) => {
		await page.goto("/does-not-exist")
		await expectAnchorNavigation(page)
	})
})
