export const locales = ["en", "ru"] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = "en"

export interface PageMeta {
	title: string
	description?: string
}

export interface NotFoundContent extends PageMeta {
	description: string
	backLabel: string
}

export interface LocalizedSiteMeta {
	name: string
	description: string
	pages: {
		notFound: NotFoundContent
	}
}

export const site = {
	en: {
		name: "Landing App",
		description: "Build stunning interfaces with Astro, React, Hero UI & Tailwind CSS",
		pages: {
			notFound: {
				title: "Page not found",
				description: "The page you are looking for doesn't exist or has been moved.",
				backLabel: "Go back home",
			},
		},
	},
	ru: {
		name: "Landing App",
		description: "Создавайте впечатляющие интерфейсы с Astro, React, Hero UI и Tailwind CSS",
		pages: {
			notFound: {
				title: "Страница не найдена",
				description: "Запрашиваемая страница не существует или была перемещена.",
				backLabel: "Назад на главную",
			},
		},
	},
} as const satisfies Record<Locale, LocalizedSiteMeta>
