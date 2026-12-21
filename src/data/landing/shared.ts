export interface SectionHeading {
	readonly eyebrow: string
	readonly title: string
	readonly description: string
}

export interface SectionIntro extends SectionHeading {
	readonly number: string
}
