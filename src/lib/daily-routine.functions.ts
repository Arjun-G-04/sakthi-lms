import { createServerFn } from "@tanstack/react-start";
import { eq, sql } from "drizzle-orm";

import type {
	DailyRoutineLog,
	MistakeEntry,
	NonNegotiableStatus,
	RoutineBlock,
} from "#/components/DailyRoutine/types";
import { db } from "#/db/index.server";
import { dailyRoutineLogs } from "#/db/schema";
import {
	createInitialLog,
	DATE_REGEX,
	isPlainObject,
	isValidTrackId,
	normalizeRoutineLog,
	safeParseJson,
} from "#/lib/daily-routine.shared";

function validateDate(input: unknown, field = "date"): string {
	if (typeof input !== "string" || !DATE_REGEX.test(input)) {
		throw new Error(`Invalid payload: ${field} must be in YYYY-MM-DD format`);
	}
	return input;
}

function isValidRoutineBlock(block: unknown): block is RoutineBlock {
	if (!isPlainObject(block)) return false;
	return (
		typeof block.id === "string" &&
		typeof block.plannedStart === "string" &&
		typeof block.plannedEnd === "string" &&
		typeof block.title === "string" &&
		typeof block.category === "string" &&
		typeof block.completed === "boolean"
	);
}

function isValidMistakeEntry(entry: unknown): entry is MistakeEntry {
	if (!isPlainObject(entry)) return false;
	return (
		typeof entry.id === "string" &&
		typeof entry.errorTrap === "string" &&
		typeof entry.fixRule === "string"
	);
}

function validateRoutineLog(input: unknown): DailyRoutineLog {
	if (!isPlainObject(input)) {
		throw new Error("Invalid payload: routine log must be an object");
	}
	const date = validateDate(input.date);
	if (!isValidTrackId(input.trackId)) {
		throw new Error("Invalid payload: trackId must be A, B, or C");
	}
	if (
		!Array.isArray(input.blocks) ||
		!input.blocks.every(isValidRoutineBlock)
	) {
		throw new Error("Invalid payload: blocks must be a valid array");
	}
	if (
		input.mistakeLog !== undefined &&
		(!Array.isArray(input.mistakeLog) ||
			!input.mistakeLog.every(isValidMistakeEntry))
	) {
		throw new Error("Invalid payload: mistakeLog must be a valid array");
	}
	if (
		input.nonNegotiables !== undefined &&
		!isPlainObject(input.nonNegotiables)
	) {
		throw new Error("Invalid payload: nonNegotiables must be an object");
	}

	return normalizeRoutineLog({
		date,
		trackId: input.trackId,
		blocks: input.blocks,
		mistakeLog: input.mistakeLog,
		nonNegotiables: input.nonNegotiables as NonNegotiableStatus | undefined,
	});
}

export const loadRoutineLogFn = createServerFn({ method: "GET" })
	.inputValidator((input: unknown): string => validateDate(input))
	.handler(async ({ data: date }): Promise<DailyRoutineLog> => {
		const row = await db
			.select()
			.from(dailyRoutineLogs)
			.where(eq(dailyRoutineLogs.date, date))
			.get();

		if (!row) {
			return createInitialLog(date, "A");
		}

		const blocks = safeParseJson<RoutineBlock[]>(row.blocksJson, []);
		const mistakeLog = safeParseJson<MistakeEntry[]>(row.mistakeLogJson, []);
		const nonNegotiables = safeParseJson<NonNegotiableStatus>(
			row.nonNegotiablesJson,
			{},
		);

		return normalizeRoutineLog({
			date: row.date,
			trackId: isValidTrackId(row.trackId) ? row.trackId : "A",
			blocks,
			mistakeLog,
			nonNegotiables,
		});
	});

export const saveRoutineLogFn = createServerFn({ method: "POST" })
	.inputValidator(
		(input: unknown): DailyRoutineLog => validateRoutineLog(input),
	)
	.handler(async ({ data }) => {
		const blocksJson = JSON.stringify(data.blocks);
		const mistakeLogJson = JSON.stringify(data.mistakeLog);
		const nonNegotiablesJson = JSON.stringify(data.nonNegotiables ?? {});

		await db
			.insert(dailyRoutineLogs)
			.values({
				date: data.date,
				trackId: data.trackId,
				blocksJson,
				mistakeLogJson,
				nonNegotiablesJson,
			})
			.onConflictDoUpdate({
				target: dailyRoutineLogs.date,
				set: {
					trackId: data.trackId,
					blocksJson,
					mistakeLogJson,
					nonNegotiablesJson,
					updatedAt: sql`(unixepoch())`,
				},
			});

		return { ok: true as const };
	});

export const importRoutineLogsFn = createServerFn({ method: "POST" })
	.inputValidator((input: unknown): DailyRoutineLog[] => {
		if (!Array.isArray(input)) {
			throw new Error("Invalid payload: expected an array of routine logs");
		}
		return input.map(validateRoutineLog);
	})
	.handler(async ({ data: logs }) => {
		if (logs.length === 0) {
			return { ok: true as const, importedCount: 0, skippedCount: 0 };
		}

		const dedupedByDate = new Map<string, DailyRoutineLog>();
		for (const log of logs) {
			dedupedByDate.set(log.date, log);
		}
		const uniqueLogs = Array.from(dedupedByDate.values());

		const rows = uniqueLogs.map((log) => ({
			date: log.date,
			trackId: log.trackId,
			blocksJson: JSON.stringify(log.blocks),
			mistakeLogJson: JSON.stringify(log.mistakeLog),
			nonNegotiablesJson: JSON.stringify(log.nonNegotiables ?? {}),
		}));

		const res = await db
			.insert(dailyRoutineLogs)
			.values(rows)
			.onConflictDoNothing({ target: dailyRoutineLogs.date });

		const importedCount = res.rowsAffected;
		const skippedCount = uniqueLogs.length - importedCount;

		return { ok: true as const, importedCount, skippedCount };
	});
