import {
	Button,
	Description,
	FieldError,
	Form,
	Input,
	Label,
	Modal,
	TextField,
} from "@heroui/react"
import { Check, Plus } from "lucide-react"
import { useState } from "react"
import type { Alarm } from "./types"

export function AlarmModal({ onSave }: { onSave: (alarm: Alarm) => void }) {
	const [alarm, setAlarm] = useState<Partial<Alarm>>()

	return (
		<Modal>
			<Button variant="secondary">
				<Plus />
				Add Alarm
			</Button>
			<Modal.Backdrop>
				<Modal.Container>
					<Modal.Dialog className="sm:max-w-150">
						<Modal.CloseTrigger />
						<Modal.Header>
							<Modal.Heading>Add a new alarm</Modal.Heading>
						</Modal.Header>
						<Modal.Body>
							<Form className="flex w-96 flex-col gap-4">
								<TextField
									isRequired
									name="Alarm"
									type="text"
									value={alarm?.name}
									onChange={(val) => {
										setAlarm((al) => ({ ...al, name: val }))
									}}
								>
									<Label>Alarm name</Label>
									<Input placeholder="Alarm [x]" />
									<FieldError />
								</TextField>
								<TextField
									isRequired
									minLength={7}
									name="Color"
									type="text"
									value={alarm?.color}
									onChange={(val) => {
										setAlarm((al) => ({ ...al, color: val }))
									}}
								>
									<Label>Color</Label>
									<Input placeholder="Enter your password" />
									<Description>Must be a valid color</Description>
									<FieldError />
								</TextField>
							</Form>
						</Modal.Body>
						<Modal.Footer>
							<div className="flex gap-2">
								<Button slot="close" onClick={() => onSave(alarm as Alarm)}>
									<Check />
									Submit
								</Button>
								<Button type="reset" variant="secondary">
									Reset
								</Button>
							</div>
						</Modal.Footer>
					</Modal.Dialog>
				</Modal.Container>
			</Modal.Backdrop>
		</Modal>
	)
}
