"use client"

import { cn, Disclosure, Popover } from "@heroui/react"
import { FlaskConical, PanelLeftClose, PanelLeftOpen } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import {
	NAVIGATION,
	type NavItem,
	type NavSection,
	resolveActiveHref,
} from "@/config/navigation"

type AppSidebarProps = {
	/** Closes the mobile drawer after a navigation. */
	onNavigate?: () => void
	/** Renders the icon-only rail. Ignored when `onToggleCollapse` is absent. */
	collapsed?: boolean
	/** When provided, the collapse toggle is rendered at the bottom of the rail. */
	onToggleCollapse?: () => void
}

export default function AppSidebar({
	onNavigate,
	collapsed = false,
	onToggleCollapse,
}: AppSidebarProps) {
	const pathname = usePathname()
	const activeHref = resolveActiveHref(pathname)

	return (
		<div className="flex h-full flex-col">
			<div
				className={cn(
					"flex h-16 shrink-0 items-center gap-2.5 border-b border-border",
					collapsed ? "justify-center px-0" : "px-5",
				)}
			>
				<FlaskConical className="size-5 shrink-0 text-accent" />
				{!collapsed && (
					<span className="truncate font-semibold">Laboratory Analysis</span>
				)}
			</div>

			<nav
				className={cn(
					"flex-1 space-y-1 overflow-y-auto py-3",
					collapsed ? "px-2" : "px-3",
				)}
			>
				{NAVIGATION.map((entry) => {
					if (entry.kind === "item") {
						return (
							<NavLink
								key={entry.href}
								item={entry}
								active={entry.href === activeHref}
								collapsed={collapsed}
								onNavigate={onNavigate}
							/>
						)
					}

					const containsActive = entry.children.some(
						(child) => child.href === activeHref,
					)

					if (collapsed) {
						return (
							<CollapsedSection
								key={entry.label}
								section={entry}
								activeHref={activeHref}
								containsActive={containsActive}
								onNavigate={onNavigate}
							/>
						)
					}

					const SectionIcon = entry.icon

					return (
						<Disclosure
							key={entry.label}
							defaultExpanded={containsActive}
							className="border-none bg-transparent p-0 shadow-none"
						>
							<Disclosure.Heading>
								<Disclosure.Trigger className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-default">
									<SectionIcon className="size-4 shrink-0 text-muted" />
									<span className="flex-1 text-left">{entry.label}</span>
									<Disclosure.Indicator className="size-4 shrink-0 text-muted" />
								</Disclosure.Trigger>
							</Disclosure.Heading>
							<Disclosure.Content>
								<Disclosure.Body className="mt-1 ml-5 space-y-1 border-l border-border p-0 pl-3">
									{entry.children.map((child) => (
										<NavLink
											key={child.href}
											item={child}
											active={child.href === activeHref}
											onNavigate={onNavigate}
										/>
									))}
								</Disclosure.Body>
							</Disclosure.Content>
						</Disclosure>
					)
				})}
			</nav>

			{onToggleCollapse && (
				<div
					className={cn(
						"shrink-0 border-t border-border py-3",
						collapsed ? "px-2" : "px-3",
					)}
				>
					<button
						type="button"
						onClick={onToggleCollapse}
						aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}
						aria-expanded={!collapsed}
						title={collapsed ? "Expand navigation" : "Collapse navigation"}
						className={cn(
							"flex w-full items-center gap-3 rounded-lg py-2 text-sm text-foreground transition-colors hover:bg-default",
							collapsed ? "justify-center px-0" : "px-3",
						)}
					>
						{collapsed ? (
							<PanelLeftOpen className="size-4 shrink-0 text-muted" />
						) : (
							<PanelLeftClose className="size-4 shrink-0 text-muted" />
						)}
						{!collapsed && <span className="truncate">Collapse</span>}
					</button>
				</div>
			)}
		</div>
	)
}

/**
 * On the rail a section can't expand inline, so its children open in a popover
 * anchored to the section icon.
 */
function CollapsedSection({
	section,
	activeHref,
	containsActive,
	onNavigate,
}: {
	section: NavSection
	activeHref: string | undefined
	containsActive: boolean
	onNavigate?: () => void
}) {
	const [isOpen, setOpen] = useState(false)
	const SectionIcon = section.icon

	return (
		<Popover isOpen={isOpen} onOpenChange={setOpen}>
			<Popover.Trigger
				aria-label={section.label}
				title={section.label}
				className={cn(
					"flex w-full cursor-pointer items-center justify-center rounded-lg py-2 transition-colors",
					containsActive
						? "bg-accent-soft text-accent-soft-foreground"
						: "text-foreground hover:bg-default",
				)}
			>
				<SectionIcon
					className={cn(
						"size-4 shrink-0",
						containsActive ? "text-accent" : "text-muted",
					)}
				/>
			</Popover.Trigger>
			<Popover.Content placement="right top" className="w-56 p-0">
				<Popover.Dialog aria-label={section.label} className="p-2">
					<p className="px-3 pb-1 text-xs font-medium text-muted">
						{section.label}
					</p>
					<div className="space-y-1">
						{section.children.map((child) => (
							<NavLink
								key={child.href}
								item={child}
								active={child.href === activeHref}
								onNavigate={() => {
									setOpen(false)
									onNavigate?.()
								}}
							/>
						))}
					</div>
				</Popover.Dialog>
			</Popover.Content>
		</Popover>
	)
}

function NavLink({
	item,
	active,
	collapsed = false,
	onNavigate,
}: {
	item: NavItem
	active: boolean
	collapsed?: boolean
	onNavigate?: () => void
}) {
	const Icon = item.icon

	return (
		<Link
			href={item.href}
			onClick={onNavigate}
			aria-current={active ? "page" : undefined}
			aria-label={collapsed ? item.label : undefined}
			title={collapsed ? item.label : undefined}
			className={cn(
				"flex items-center gap-3 rounded-lg py-2 text-sm transition-colors",
				collapsed ? "justify-center px-0" : "px-3",
				active
					? "bg-accent-soft font-medium text-accent-soft-foreground"
					: "text-foreground hover:bg-default",
			)}
		>
			<Icon
				className={cn("size-4 shrink-0", active ? "text-accent" : "text-muted")}
			/>
			{!collapsed && <span className="truncate">{item.label}</span>}
		</Link>
	)
}
