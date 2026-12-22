import { expect, test } from "@playwright/test"

test.describe("Home page", () => {
	test("renders key sections and content", async ({ page }) => {
		await page.goto("/")

		await expect(page).toHaveTitle("Landing App")
		await expect(page.getByRole("heading", { level: 1 })).toHaveText(
			"Build stunning interfaces with modern tools",
		)

		for (const id of ["hero", "products", "features", "about", "contact", "docs", "cta"]) {
			await expect(page.locator(`#${id}`)).toBeVisible()
		}

		await expect(page.locator("footer")).toBeVisible()
	})

	test("header exposes search, auth placeholders, and theme controls", async ({ page }) => {
		await page.goto("/")

		const header = page.locator("header")

		await expect(header.getByRole("searchbox", { name: "Search" })).toBeVisible()
		await expect(header.getByRole("link", { name: "Log in", exact: true })).toHaveAttribute(
			"href",
			"/login",
		)
		await expect(header.getByRole("link", { name: "Start Free", exact: true })).toHaveAttribute(
			"href",
			"/signup",
		)
		await expect(header.getByRole("button", { name: "Toggle theme" })).toBeVisible()
	})

	test("hero calls to action keep expected targets", async ({ page }) => {
		await page.goto("/")

		const hero = page.locator("#hero")

		await expect(hero.getByRole("link", { name: "Try it free" })).toHaveAttribute("href", "/signup")
		await expect(hero.getByRole("link", { name: "Learn More" })).toHaveAttribute(
			"href",
			"#features",
		)
	})

	test("does not leak page errors", async ({ page }) => {
		const errors: string[] = []
		page.on("pageerror", (error) => errors.push(error.message))

		await page.goto("/")
		await expect(page.locator("#hero")).toBeVisible()

		expect(errors).toEqual([])
	})
})

test.describe("Reduced motion", () => {
	test.use({ contextOptions: { reducedMotion: "reduce" } })

	test("hero content is visible without animations", async ({ page }) => {
		await page.goto("/")

		const title = page.locator("#hero-title")

		await expect(title).toBeVisible()
		await expect(title).toHaveCSS("opacity", "1")
		await expect(title).toHaveCSS("animation-name", "none")
	})
})
