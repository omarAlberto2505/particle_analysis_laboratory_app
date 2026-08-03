import { Chip, Input } from "@heroui/react"
import { useState } from "react"
import type { DataGridColumn } from "../DataGrid"
import type { Alarm, ParticleAnalysisRow } from "./types"

export const OMITTED_COLUMNS = ["id"]
const mockData: ParticleAnalysisRow[] = [
	{
		id: 1,
		lower_limit: 10,
		upper_limit: 20,
		result: 10,
	},
]
export function useParticleAnalysisData() {
	const [rows, setRows] = useState<ParticleAnalysisRow[]>([...mockData])
	const [columns, setColumns] = useState<(keyof ParticleAnalysisRow)[]>([
		"lower_limit",
		"separator",
		"upper_limit",
		"result",
	])
	const [metadataAlarms, setMetadataAlarms] = useState<Alarm[]>([])

	const onAppendNewRow = () => {
		setRows((rows) => {
			const newRows = [...rows]
			const lastRow = newRows[newRows.length - 1]

			const newRow = Object.fromEntries(
				Object.keys(lastRow).map((k) => [k, 0]),
			) as ParticleAnalysisRow

			newRows.push({
				...newRow,
				lower_limit: lastRow.upper_limit,
				id: lastRow.id + 1,
			})
			return newRows
		})
	}

	const onChangeUpperLimit = (id: number, newUpperLimit: number) => {
		setRows((rows) => {
			const newRows = [...rows]
			const row = newRows.find((r) => r.id === id)

			if (row) {
				row.upper_limit = newUpperLimit

				const nextRow = newRows.find((r) => r.id === id + 1)
				if (nextRow) {
					nextRow.lower_limit = newUpperLimit
				}
			}

			return newRows
		})
	}

	const onChangeRow = (row: ParticleAnalysisRow) => {
		setRows((rows) => [
			...rows.map((r) => {
				if (r.id === row.id) {
					console.log("new row....", r, row)
					return row
				} else {
					return r
				}
			}),
		])
	}

	const onNewAlarm = (alarm: Alarm) => {
		const matchAlarm = metadataAlarms.find(
			(al) =>
				al.name.trim().toLocaleLowerCase() ===
				alarm.name.trim().toLocaleLowerCase(),
		)

		if (matchAlarm) {
			return new Error(
				"The alarm name matches with one of alarm already defined",
			)
		}

		setMetadataAlarms((alarms) => [...alarms, alarm])
		setColumns((cols) => [...cols, alarm.name])
		setRows((rows) => [...rows.map((row) => ({ ...row, [alarm.name]: 0 }))])
	}

	const onDeleteAlarm = (alarm: Alarm) => {
		const matchAlarm = metadataAlarms.find(
			(al) =>
				al.name.trim().toLocaleLowerCase() ===
				alarm.name.trim().toLocaleLowerCase(),
		)

		if (!matchAlarm) {
			return new Error("The alarm name does not exist")
		}

		setMetadataAlarms((alarms) => [
			...alarms.filter((al) => al.name !== matchAlarm.name),
		])
		setRows((rows) => [
			...rows.map((row) => {
				delete row[matchAlarm.name]
				return row
			}),
		])
	}

	const dataGridColumns: DataGridColumn<ParticleAnalysisRow>[] = columns
		.filter((k) => !OMITTED_COLUMNS.includes(k))
		.map((k) => {
			if (k === "separator")
				return {
					key: k,
					header: "",
					width: 10,
					renderCell: () => <Chip color="warning">{"< x <="}</Chip>,
				}

			const column: DataGridColumn<ParticleAnalysisRow> = {
				key: k,
				renderCell: (row) => (
					<div className="w-40 space-y-3">
						<Input
							type="number"
							key={k}
							fullWidth
							value={row[k]}
							onChange={(event) => {
								onChangeRow({ ...row, [k]: Number(event.target.value) })
							}}
						/>
					</div>
				),
			}
			return column
		})
	return {
		rows,
		dataGridColumns,
		onAppendNewRow,
		onChangeUpperLimit,
		onChangeRow,
		onNewAlarm,
		onDeleteAlarm,
	}
}
