import { expect, test } from "bun:test";
import { WEDDING_STARTS_AT } from "./Countdown";

test("the countdown targets 13 December 2026 at 6:00 PM in Hyderabad", () => {
  expect(new Date(WEDDING_STARTS_AT).toISOString()).toBe("2026-12-13T12:30:00.000Z");
});