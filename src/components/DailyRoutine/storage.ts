import {
	DATE_REGEX,
	hasLoggedProgress,
	isPlainObject,
	normalizeRoutineLog,
} from "#/lib/daily-routine.shared";
import type { DailyRoutineLog } from "./types";

const STORAGE_PREFIX = "sakthi_routine_log_";

/**
 * TEMP: Collects all logged routine entries from browser localStorage for one-time DB sync.
 * Remove this file in the next release after migration.
 */
export function collectLocalRoutineLogs(): DailyRoutineLog[] {
	if (typeof window === "undefined") return [];
	const logs: DailyRoutineLog[] = [];

	for (let i = 0; i < window.localStorage.length; i++) {
		const key = window.localStorage.key(i);
		if (!key || !key.startsWith(STORAGE_PREFIX)) continue;

		const raw = window.localStorage.getItem(key);
		if (!raw) continue;

		try {
			const parsed = JSON.parse(raw) as unknown;
			if (
				!isPlainObject(parsed) ||
				typeof parsed.date !== "string" ||
				!DATE_REGEX.test(parsed.date) ||
				!Array.isArray(parsed.blocks)
			) {
				continue;
			}

			const normalized = normalizeRoutineLog(
				parsed as Partial<DailyRoutineLog> & { date: string },
			);

			if (hasLoggedProgress(normalized)) {
				logs.push(normalized);
			}
		} catch {
			// Skip malformed localStorage entries
		}
	}

	return logs;
}
