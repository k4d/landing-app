import type { Page } from "@playwright/test"

export async function waitForHydration(page: Page, selector: string) {
	await page.waitForFunction((target) => {
		const island = document.querySelector(target)?.closest("astro-island")
		return Boolean(island && !island.hasAttribute("ssr"))
	}, selector)
}
