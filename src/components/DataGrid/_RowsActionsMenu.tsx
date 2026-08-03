import { Dropdown } from "@heroui/react"
import { buttonVariants } from "@heroui/styles"
import { MoreHorizontal } from "lucide-react"
import type { DataGridRow, DataGridRowAction } from "./types"

export function RowActionsMenu<T extends DataGridRow>({
	actions,
	label,
	row,
	rowIndex,
}: {
	actions: DataGridRowAction<T>[]
	label: string
	row: T
	rowIndex: number
}) {
	const visible = actions.filter((action) => !action.isHidden?.(row))

	if (visible.length === 0) {
		return null
	}

	return (
		<Dropdown>
			<Dropdown.Trigger
				aria-label={label}
				className={buttonVariants({
					isIconOnly: true,
					size: "sm",
					variant: "tertiary",
				})}
			>
				<MoreHorizontal className="size-4" />
			</Dropdown.Trigger>
			<Dropdown.Popover placement="bottom end">
				<Dropdown.Menu>
					{visible.map((action) => (
						<Dropdown.Item
							id={action.key}
							isDisabled={action.isDisabled?.(row)}
							key={action.key}
							onAction={() => action.onAction(row, rowIndex)}
							variant={action.variant === "danger" ? "danger" : "default"}
						>
							{action.icon}
							{action.label}
						</Dropdown.Item>
					))}
				</Dropdown.Menu>
			</Dropdown.Popover>
		</Dropdown>
	)
}
