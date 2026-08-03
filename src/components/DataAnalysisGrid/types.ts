export type Alarm = {
	name: string
	color: string
}
export type ParticleAnalysisRow = Record<string, number | string> & {
	id: number
	lower_limit: number
	upper_limit: number
	result: number
}
