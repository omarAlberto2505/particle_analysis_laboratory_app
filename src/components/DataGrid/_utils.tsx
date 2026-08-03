import type { ReactNode } from "react"
import type { Key } from "react-aria-components"

import type { DataGridRow } from "."

export function defaultGetRowId(row: DataGridRow, index: number): Key {
	const id = row.id
	return typeof id === "string" || typeof id === "number" ? id : index
}

export function humanize(key: string): string {
	const spaced = key
		.replace(/[_-]+/g, " ")
		.replace(/([a-z0-9])([A-Z])/g, "$1 $2")
		.trim()
	return spaced.charAt(0).toUpperCase() + spaced.slice(1)
}

export function formatValue(value: unknown): ReactNode {
	if (value === null || value === undefined || value === "") {
		return <span className="text-muted">—</span>
	}
	if (typeof value === "boolean") {
		return value ? "Yes" : "No"
	}
	if (value instanceof Date) {
		return value.toLocaleString()
	}
	if (typeof value === "object") {
		return JSON.stringify(value)
	}
	return String(value)
}
