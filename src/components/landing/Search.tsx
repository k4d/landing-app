import { Kbd, SearchField } from "@heroui/react"
import { SearchIcon } from "lucide-react"
import { useEffect, useRef } from "react"

export const Search = () => {
	const inputRef = useRef<HTMLInputElement>(null)

	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			if ((event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === "k") {
				event.preventDefault()
				inputRef.current?.focus()
				inputRef.current?.select()
				return
			}

			if (event.key === "Escape" && document.activeElement === inputRef.current) {
				inputRef.current?.blur()
			}
		}

		window.addEventListener("keydown", handleKeyDown)
		return () => window.removeEventListener("keydown", handleKeyDown)
	}, [])

	return (
		<search className="flex items-center">
			<SearchField
				aria-label="Search"
				className="group relative w-36 focus-within:w-48 motion-safe:transition-[width] motion-safe:duration-150"
				name="search"
			>
				<SearchField.Group className="h-9 w-full rounded-lg border border-gray-200 bg-gray-50 shadow-none transition-colors focus-within:border-gray-300 focus-within:bg-white focus-within:ring-0">
					<SearchField.SearchIcon className="text-gray-400">
						<SearchIcon strokeWidth={1} />
					</SearchField.SearchIcon>
					<SearchField.Input
						ref={inputRef}
						className="font-normal text-gray-800 text-sm placeholder:text-gray-400"
						placeholder="Search..."
					/>
					<SearchField.ClearButton className="text-gray-400" />
				</SearchField.Group>
				<Kbd className="pointer-events-none absolute top-1/2 right-3 hidden h-5 -translate-y-1/2 rounded-md border border-gray-200 bg-white px-1.5 py-0.5 font-medium text-[10px] text-gray-400 group-data-[empty=true]:md:inline-flex">
					<Kbd.Abbr keyValue="command" />
					<Kbd.Content>K</Kbd.Content>
				</Kbd>
			</SearchField>
		</search>
	)
}
