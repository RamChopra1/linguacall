import assert from "node:assert/strict";
import { test } from "node:test";
import Retell from "retell-sdk";
import { TIME_SLOTS } from "../lib/onboarding-data";
import { normalizePhone } from "../lib/phone";
import { isCallDue, localDayAndTime } from "../lib/schedule";

const schedule = { days_of_week: ["Mon"], time_slot: "8:00 AM", timezone: "America/Toronto" };

test("a call is due at the chosen day and time in the user's timezone", () => {
    assert.equal(isCallDue(new Date("2026-12-28T13:00:30Z"), schedule), true); // 8:00 AM Toronto
    assert.equal(isCallDue(new Date("2026-12-28T13:01:00Z"), schedule), false); // one minute late
    assert.equal(isCallDue(new Date("2026-12-29T13:00:00Z"), schedule), false); // Tuesday
    assert.equal(isCallDue(new Date("2026-12-28T13:00:00Z"), { ...schedule, timezone: "Asia/Tokyo" }), false);
});

test("daylight saving time does not shift the call", () => {
    assert.equal(isCallDue(new Date("2026-07-06T12:00:00Z"), schedule), true); // 8:00 AM in summer
    assert.equal(isCallDue(new Date("2026-07-06T13:00:00Z"), schedule), false);
});

test("every time offered at sign-up can be matched", () => {
    const seen = new Set<string>();
    for (let minute = 0; minute < 24 * 60; minute += 15) {
        seen.add(localDayAndTime(new Date(Date.UTC(2026, 11, 28, 0, minute)), "UTC").time);
    }
    assert.deepEqual(TIME_SLOTS.filter((slot) => !seen.has(slot)), []);
});

test("Retell's real signature is accepted, and a changed or old message is not", async () => {
    const { symmetric } = await import("retell-sdk/lib/webhook_auth");
    const body = JSON.stringify({ event: "call_ended", call: { call_id: "abc" } });
    const good = await symmetric.sign(body, "key_test");
    assert.equal(await Retell.verify(body, "key_test", good), true);
    assert.equal(await Retell.verify(body + " ", "key_test", good), false);
    assert.equal(await Retell.verify(body, "wrong_key", good), false);
    const old = await symmetric.sign(body, "key_test", Date.now() - 6 * 60 * 1000);
    assert.equal(await Retell.verify(body, "key_test", old), false);
});

test("phone numbers are cleaned, and incomplete ones are refused", () => {
    assert.equal(normalizePhone("+1 (416) 555-0123"), "+14165550123");
    assert.equal(normalizePhone("+1 4165550123"), "+14165550123");
    for (const bad of ["4165550123", "PENDING_user_1", "", null, undefined, 5]) assert.equal(normalizePhone(bad), null);
});
