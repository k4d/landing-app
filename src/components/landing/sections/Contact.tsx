import {
	Button,
	Description,
	FieldError,
	FieldGroup,
	Form,
	Input,
	Label,
	Link,
	TextArea,
	TextField,
} from "@heroui/react"
import { type LucideIcon, Mail, MapPin, MessageSquare, Send } from "lucide-react"
import { useState } from "react"
import type { ContactIcon, ContactSection } from "@/data/landing"

const contactIcons: Record<ContactIcon, LucideIcon> = {
	mail: Mail,
	mapPin: MapPin,
	messageSquare: MessageSquare,
}

export const Contact = ({ intro, items, form }: ContactSection) => {
	const [messageLength, setMessageLength] = useState(0)

	return (
		<section id="contact" aria-labelledby="contact-title" className="w-full py-16">
			<div className="mx-auto grid max-w-6xl grid-cols-2 items-start gap-x-16">
				<div>
					<p className="mb-2 font-normal text-gray-400 text-xs tracking-widest">
						<span className="text-indigo-600">{intro.number}</span>
						<span className="mx-2 mb-0.5 inline-block h-px w-4 bg-gray-400/50 align-middle" />
						<span className="uppercase">{intro.eyebrow}</span>
					</p>
					<h2
						id="contact-title"
						className="bg-linear-to-r from-gray-800 to-gray-600 bg-clip-text font-bold text-5xl text-transparent tracking-tighter"
					>
						{intro.title}
					</h2>
					<p className="mt-8 font-extralight text-base text-gray-600 leading-relaxed">
						{intro.description}
					</p>

					<div className="mt-10 flex flex-col gap-y-4">
						{items.map((item) => {
							const Icon = contactIcons[item.icon]
							const content = (
								<>
									<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-indigo-100 bg-linear-to-br from-white to-transparent">
										<Icon className="h-5 w-5 text-indigo-800" strokeWidth={1} aria-hidden="true" />
									</div>
									<div>
										<p className="font-medium text-gray-800 text-sm tracking-tight">{item.title}</p>
										<p className="font-extralight text-gray-600 text-sm leading-relaxed">
											{item.text}
										</p>
									</div>
								</>
							)

							return item.href ? (
								<Link
									key={item.title}
									href={item.href}
									className="flex items-center gap-x-4 no-underline motion-safe:transition-opacity hover:opacity-80"
								>
									{content}
								</Link>
							) : (
								<div key={item.title} className="flex items-center gap-x-4">
									{content}
								</div>
							)
						})}
					</div>
				</div>

				<Form
					id="contact-form"
					className="flex flex-col gap-6 rounded-xl border border-gray-200 bg-linear-to-br from-gray-50 to-transparent p-6"
					onSubmit={(e) => {
						e.preventDefault()
						const formData = new FormData(e.currentTarget)
						const firstName = String(formData.get("firstName") ?? "")
						const lastName = String(formData.get("lastName") ?? "")
						const email = String(formData.get("email") ?? "")
						const message = String(formData.get("message") ?? "")
						const subject = encodeURIComponent(`Project inquiry from ${firstName} ${lastName}`)
						const body = encodeURIComponent(
							`Name: ${firstName} ${lastName}\nEmail: ${email}\n\n${message}`,
						)
						window.location.href = `mailto:hello@landingapp.dev?subject=${subject}&body=${body}`
					}}
				>
					<FieldGroup className="grid grid-cols-2 gap-4">
						<TextField isRequired name="firstName">
							<Label>{form.firstNameLabel}</Label>
							<Input
								autoComplete="given-name"
								className="rounded-lg placeholder:text-gray-400"
								placeholder={form.firstNamePlaceholder}
							/>
							<FieldError />
						</TextField>
						<TextField isRequired name="lastName">
							<Label>{form.lastNameLabel}</Label>
							<Input
								autoComplete="family-name"
								className="rounded-lg placeholder:text-gray-400"
								placeholder={form.lastNamePlaceholder}
							/>
							<FieldError />
						</TextField>
					</FieldGroup>

					<TextField
						isRequired
						name="email"
						type="email"
						validate={(value) => {
							if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
								return form.emailError
							}
							return null
						}}
					>
						<Label>{form.emailLabel}</Label>
						<Input
							autoComplete="email"
							className="rounded-lg placeholder:text-gray-400"
							placeholder={form.emailPlaceholder}
						/>
						<Description>{form.emailDescription}</Description>
						<FieldError />
					</TextField>

					<TextField
						isRequired
						name="message"
						validate={(value) => {
							if (value.length < 10) {
								return form.messageError
							}
							return null
						}}
					>
						<Label>{form.messageLabel}</Label>
						<TextArea
							className="rounded-lg placeholder:text-gray-400"
							maxLength={500}
							placeholder={form.messagePlaceholder}
							rows={4}
							onChange={(e) => setMessageLength(e.target.value.length)}
						/>
						<Description>
							{messageLength} {form.messageCounterSuffix}
						</Description>
						<FieldError />
					</TextField>

					<div className="flex justify-center">
						<Button
							type="submit"
							size="md"
							className="group h-11 bg-linear-to-r from-indigo-900 to-indigo-600 motion-safe:transition-[filter] duration-300 hover:brightness-110"
						>
							<span className="font-light text-base text-white">{form.submitLabel}</span>
							<Send
								strokeWidth={1.5}
								aria-hidden="true"
								className="h-4 w-4 text-white motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
							/>
						</Button>
					</div>
				</Form>
			</div>
		</section>
	)
}
