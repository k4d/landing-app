import { defineConfig } from "@playwright/test"

const baseURL = "http://127.0.0.1:4321"

export default defineConfig({
	testDir: "./tests/e2e",
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 1 : 0,
	workers: process.env.CI ? 4 : undefined,
	reporter: process.env.CI ? "blob" : [["list"], ["html", { open: "never" }]],
	use: {
		baseURL,
		viewport: { width: 1420, height: 900 },
		trace: "on-first-retry",
		screenshot: "only-on-failure",
		video: "retain-on-failure",
	},
	projects: [
		{
			name: "chromium",
			use: { browserName: "chromium" },
		},
	],
	webServer: {
		command: "bun run build && bunx astro preview --host 127.0.0.1 --port 4321",
		url: baseURL,
		reuseExistingServer: !process.env.CI,
		timeout: 120_000,
		stdout: process.env.CI ? "ignore" : "pipe",
		stderr: "pipe",
	},
})
