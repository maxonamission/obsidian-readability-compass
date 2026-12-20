import { describe, expect, it } from "vitest";
import {
	REFRESH_BASE_MS,
	REFRESH_MAX_MS,
	refreshDelayMs,
} from "../refresh-delay";

describe("refreshDelayMs (BC_E6_S3)", () => {
	it("uses the base delay for short documents", () => {
		expect(refreshDelayMs(0)).toBe(REFRESH_BASE_MS);
		expect(refreshDelayMs(1000)).toBe(REFRESH_BASE_MS);
		expect(refreshDelayMs(50_000)).toBe(REFRESH_BASE_MS);
	});

	it("grows monotonically between the base and the cap", () => {
		let previous = REFRESH_BASE_MS;
		for (let len = 50_001; len <= 750_000; len += 25_000) {
			const delay = refreshDelayMs(len);
			expect(delay).toBeGreaterThanOrEqual(previous);
			previous = delay;
		}
	});

	it("is capped at the maximum for very large documents", () => {
		expect(refreshDelayMs(750_000)).toBe(REFRESH_MAX_MS);
		expect(refreshDelayMs(10_000_000)).toBe(REFRESH_MAX_MS);
	});

	it("interpolates linearly in between", () => {
		// Halfway between 50k and 750k → halfway between 400 and 2000.
		expect(refreshDelayMs(400_000)).toBe(1200);
	});
});
