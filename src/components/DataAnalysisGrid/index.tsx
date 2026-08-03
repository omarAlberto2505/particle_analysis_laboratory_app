"use client"

import { Button, Tooltip } from "@heroui/react"
import { Plus } from "lucide-react"
import DataGrid from "../DataGrid"
import { AlarmModal } from "./_AlarmModal"
import { useParticleAnalysisData } from "./_useParticleAnalysisData"

export function DataAnalysisGrid() {
	const { rows, dataGridColumns, onAppendNewRow, onNewAlarm } =
		useParticleAnalysisData()

	return (
		<div className="grid w-full">
			<div className="grid pb-3 grid-flow-col justify-end w-full gap-3">
				<AlarmModal onSave={onNewAlarm} />
				<Button>
					<Plus onClick={onAppendNewRow} /> New row
				</Button>
			</div>
			<DataGrid data={rows} columns={dataGridColumns} />
		</div>
	)
}
