"use client"

import { Checkbox, cn, EmptyState, Spinner, Table } from "@heroui/react"
import { Inbox } from "lucide-react"
import type { Key } from "react-aria-components"
import { RowActionsMenu } from "./_RowsActionsMenu"
import { defaultGetRowId, formatValue, humanize } from "./_utils"
import type { DataGridAlign, DataGridProps, DataGridRow } from "./types"

const ACTIONS_COLUMN_ID = "__data-grid-actions"

const ALIGN_CLASS: Record<DataGridAlign, string> = {
	start: "text-start",
	center: "text-center",
	end: "text-end",
}

export default function DataGrid<T extends DataGridRow>(
	props: DataGridProps<T>,
) {
	const {
		"aria-label": ariaLabel = "Data grid",
		className = "min-w-150",
		columns,
		data,
		defaultSelectedKeys,
		disabledKeys,
		emptyContent,
		getRowId = defaultGetRowId,
		isLoading = false,
		isLoadingMore = false,
		isResizable = false,
		loadingContent,
		onLoadMore,
		onRowAction,
		onSelectionChange,
		onSortChange,
		renderRowActions,
		rowActions,
		rowActionsLabel = "Options",
		selectedKeys,
		selectionBehavior,
		selectionMode = "none",
		showRowActionsHeader = false,
		sortDescriptor,
		variant,
	} = props

	const rows = data ?? []
	const showsSelection = selectionMode !== "none"
	const hasActions = Boolean(renderRowActions) || Boolean(rowActions?.length)

	const rowByKey = new Map<Key, T>()
	const indexByRow = new Map<T, number>()
	rows.forEach((row, index) => {
		rowByKey.set(getRowId(row, index), row)
		indexByRow.set(row, index)
	})

	const body = (
		<Table.Content
			aria-label={ariaLabel}
			className={className}
			defaultSelectedKeys={defaultSelectedKeys}
			disabledKeys={disabledKeys}
			onRowAction={
				onRowAction
					? (key) => {
							const row = rowByKey.get(key)
							if (row) {
								onRowAction(key, row)
							}
						}
					: undefined
			}
			onSelectionChange={onSelectionChange}
			onSortChange={onSortChange}
			selectedKeys={selectedKeys}
			selectionBehavior={selectionBehavior}
			selectionMode={selectionMode}
			sortDescriptor={sortDescriptor}
		>
			<Table.Header>
				{showsSelection ? (
					<Table.Column className="w-0 pe-0" id="__data-grid-selection">
						{selectionMode === "multiple" ? (
							<Checkbox aria-label="Select all rows" slot="selection">
								<Checkbox.Content>
									<Checkbox.Control>
										<Checkbox.Indicator />
									</Checkbox.Control>
								</Checkbox.Content>
							</Checkbox>
						) : (
							<span className="sr-only">Select</span>
						)}
					</Table.Column>
				) : null}

				{columns.map((column, columnIndex) => (
					<Table.Column
						allowsSorting={column.allowsSorting}
						className={cn(
							ALIGN_CLASS[column.align ?? "start"],
							column.className,
						)}
						defaultWidth={isResizable ? column.defaultWidth : undefined}
						id={column.key}
						isRowHeader={column.isRowHeader ?? columnIndex === 0}
						key={column.key}
						maxWidth={isResizable ? column.maxWidth : undefined}
						minWidth={isResizable ? column.minWidth : undefined}
						width={isResizable ? column.width : undefined}
					>
						{({ sortDirection }) => (
							<>
								{column.allowsSorting ? (
									<Table.SortableColumnHeader sortDirection={sortDirection}>
										{column.header ?? humanize(column.key)}
									</Table.SortableColumnHeader>
								) : (
									(column.header ?? humanize(column.key))
								)}
								{isResizable ? <Table.ColumnResizer /> : null}
							</>
						)}
					</Table.Column>
				))}

				{hasActions ? (
					<Table.Column className="w-16 text-end" id={ACTIONS_COLUMN_ID}>
						{showRowActionsHeader ? (
							rowActionsLabel
						) : (
							<span className="sr-only">{rowActionsLabel}</span>
						)}
					</Table.Column>
				) : null}
			</Table.Header>

			<Table.Body
				dependencies={[columns, rowActions, renderRowActions, isResizable]}
				items={rows}
				renderEmptyState={() =>
					isLoading
						? (loadingContent ?? (
								<div className="flex w-full items-center justify-center gap-2 py-10 text-sm text-muted">
									<Spinner size="sm" />
									Loading…
								</div>
							))
						: (emptyContent ?? (
								<EmptyState className="flex w-full flex-col items-center justify-center gap-2 py-10">
									<Inbox className="size-6 text-muted" />
									<span className="text-sm text-muted">No results found</span>
								</EmptyState>
							))
				}
			>
				{(row) => {
					const index = indexByRow.get(row) ?? 0
					const id = getRowId(row, index)

					return (
						<Table.Row id={id} key={id}>
							{showsSelection ? (
								<Table.Cell className="pe-0">
									<Checkbox aria-label="Select row" slot="selection">
										<Checkbox.Content>
											<Checkbox.Control>
												<Checkbox.Indicator />
											</Checkbox.Control>
										</Checkbox.Content>
									</Checkbox>
								</Table.Cell>
							) : null}

							{columns.map((column) => (
								<Table.Cell
									className={cn(
										ALIGN_CLASS[column.align ?? "start"],
										column.className,
									)}
									key={column.key}
									textValue={column.getTextValue?.(row)}
								>
									{column.renderCell
										? column.renderCell(row, index)
										: formatValue(row[column.key])}
								</Table.Cell>
							))}

							{hasActions ? (
								<Table.Cell className="text-end">
									{renderRowActions ? (
										renderRowActions(row, index)
									) : (
										<RowActionsMenu
											actions={rowActions ?? []}
											label={rowActionsLabel}
											row={row}
											rowIndex={index}
										/>
									)}
								</Table.Cell>
							) : null}
						</Table.Row>
					)
				}}
			</Table.Body>

			{onLoadMore ? (
				<Table.LoadMore isLoading={isLoadingMore} onLoadMore={onLoadMore}>
					<Table.LoadMoreContent className="flex justify-center py-4">
						<Spinner size="sm" />
					</Table.LoadMoreContent>
				</Table.LoadMore>
			) : null}
		</Table.Content>
	)

	return (
		<Table variant={variant}>
			{isResizable ? (
				<Table.ResizableContainer>{body}</Table.ResizableContainer>
			) : (
				<Table.ScrollContainer>{body}</Table.ScrollContainer>
			)}
		</Table>
	)
}

export type {
	DataGridAlign,
	DataGridColumn,
	DataGridColumnSize,
	DataGridColumnStaticSize,
	DataGridProps,
	DataGridRow,
	DataGridRowAction,
} from "./types"
