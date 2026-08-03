"use client"

import { cn, Drawer } from "@heroui/react"
import { Menu } from "lucide-react"
import { usePathname } from "next/navigation"
import { type ReactNode, useEffect, useState } from "react"
import AppSidebar from "@/components/app-sidebar"
import { resolveActiveTitle } from "@/config/navigation"

const COLLAPSE_STORAGE_KEY = "app-sidebar-collapsed"

export default function AppShell({ children }: { children: ReactNode }) {
	const [isDrawerOpen, setDrawerOpen] = useState(false)
	const [isCollapsed, setCollapsed] = useState(false)
	// The stored preference is only readable on the client, so it is applied
	// after mount — width transitions stay off until then to avoid a load-time
	// animation.
	const [isHydrated, setHydrated] = useState(false)
	const pathname = usePathname()

	useEffect(() => {
		setCollapsed(window.localStorage.getItem(COLLAPSE_STORAGE_KEY) === "true")
		setHydrated(true)
	}, [])

	const toggleCollapsed = () => {
		setCollapsed((previous) => {
			const next = !previous
			window.localStorage.setItem(COLLAPSE_STORAGE_KEY, String(next))
			return next
		})
	}

	return (
		<div className="flex min-h-dvh bg-background text-foreground">
			<aside
				className={cn(
					"sticky top-0 hidden h-dvh shrink-0 border-r border-border bg-surface md:block",
					isCollapsed ? "w-16" : "w-68",
					isHydrated && "transition-[width] duration-200 ease-out",
				)}
			>
				<AppSidebar
					collapsed={isCollapsed}
					onToggleCollapse={toggleCollapsed}
				/>
			</aside>

			<div className="flex min-w-0 flex-1 flex-col">
				<header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-3 border-b border-border bg-surface px-4 sm:px-6">
					<Drawer isOpen={isDrawerOpen} onOpenChange={setDrawerOpen}>
						<Drawer.Trigger
							aria-label="Open navigation"
							className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-foreground hover:bg-default md:hidden"
						>
							<Menu className="size-5" />
						</Drawer.Trigger>
						<Drawer.Backdrop>
							<Drawer.Content
								placement="left"
								className="w-68 max-w-[85vw] bg-surface p-0"
							>
								<Drawer.Dialog aria-label="Navigation" className="h-full p-0">
									<AppSidebar onNavigate={() => setDrawerOpen(false)} />
								</Drawer.Dialog>
							</Drawer.Content>
						</Drawer.Backdrop>
					</Drawer>

					<h1 className="truncate text-base font-semibold">
						{resolveActiveTitle(pathname)}
					</h1>
				</header>

				<main className="flex-1 px-4 py-6 sm:px-6">{children}</main>
			</div>
		</div>
	)
}
