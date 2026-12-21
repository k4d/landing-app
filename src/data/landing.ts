import { type AboutSection, about } from "./landing/about"
import { type ContactSection, contact } from "./landing/contact"
import { type CtaSection, cta } from "./landing/cta"
import { type DocsSection, docs } from "./landing/docs"
import { type FeaturesSection, features } from "./landing/features"
import { type HeroContent, hero } from "./landing/hero"
import { type ProductsSection, products } from "./landing/products"

export type {
	AboutIcon,
	AboutIntro,
	AboutItem,
	AboutSection,
} from "./landing/about"
export type {
	ContactForm,
	ContactIcon,
	ContactInfoItem,
	ContactSection,
} from "./landing/contact"
export type { CtaForm, CtaSection } from "./landing/cta"
export type { DocIcon, DocItem, DocsSection } from "./landing/docs"
export type { FeatureIcon, FeatureItem, FeaturesSection } from "./landing/features"
export type { HeroContent } from "./landing/hero"
export type { ProductIcon, ProductItem, ProductsSection } from "./landing/products"
export type { SectionHeading, SectionIntro } from "./landing/shared"

export interface LandingContent {
	readonly hero: HeroContent
	readonly products: ProductsSection
	readonly features: FeaturesSection
	readonly about: AboutSection
	readonly contact: ContactSection
	readonly docs: DocsSection
	readonly cta: CtaSection
}

export const landing = {
	hero,
	products,
	features,
	about,
	contact,
	docs,
	cta,
} as const satisfies LandingContent
