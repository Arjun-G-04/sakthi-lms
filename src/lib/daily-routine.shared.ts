import {
	type DailyRoutineLog,
	type MistakeEntry,
	type NonNegotiableStatus,
	type RoutineBlock,
	TRACK_TEMPLATES,
	type TrackId,
} from "#/components/DailyRoutine/types";

export const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
export const VALID_TRACK_IDS = new Set<TrackId>(["A", "B", "C"]);

export function isValidTrackId(value: unknown): value is TrackId {
	return typeof value === "string" && VALID_TRACK_IDS.has(value as TrackId);
}

export function isPlainObject(
	value: unknown,
): value is Record<string, unknown> {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function safeParseJson<T>(raw: string, fallback: T): T {
	try {
		return JSON.parse(raw) as T;
	} catch {
		return fallback;
	}
}

export function createInitialLog(
	date: string,
	trackId: TrackId = "A",
): DailyRoutineLog {
	const safeTrack: TrackId = isValidTrackId(trackId) ? trackId : "A";
	const templateBlocks = TRACK_TEMPLATES[safeTrack] || TRACK_TEMPLATES.A;
	return {
		date,
		trackId: safeTrack,
		blocks: templateBlocks.map((b) => ({ ...b })),
		mistakeLog: [],
		nonNegotiables: {},
	};
}

export function normalizeRoutineLog(
	input: Partial<DailyRoutineLog> & { date: string },
): DailyRoutineLog {
	const trackId: TrackId = isValidTrackId(input.trackId) ? input.trackId : "A";
	const blocks = Array.isArray(input.blocks) ? input.blocks : [];
	const mistakeLog = Array.isArray(input.mistakeLog) ? input.mistakeLog : [];
	const nonNegotiables = isPlainObject(input.nonNegotiables)
		? (input.nonNegotiables as NonNegotiableStatus)
		: {};

	return {
		date: input.date,
		trackId,
		blocks: blocks as RoutineBlock[],
		mistakeLog: mistakeLog as MistakeEntry[],
		nonNegotiables,
	};
}

export function hasLoggedProgress(log: DailyRoutineLog): boolean {
	if (log.mistakeLog && log.mistakeLog.length > 0) return true;
	if (
		log.nonNegotiables &&
		(log.nonNegotiables.walk ||
			log.nonNegotiables.fourEggs ||
			log.nonNegotiables.veggiesFirst ||
			log.nonNegotiables.zeroReels)
	) {
		return true;
	}
	return log.blocks.some(
		(b) =>
			b.completed ||
			!!b.actualStart ||
			!!b.actualEnd ||
			!!b.delayNote ||
			b.isCustom,
	);
}
