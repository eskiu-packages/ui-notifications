// native/web/notifications.js with a stand-in clock: a browser's timer holds 24.8 days, and a
// longer wait must not end at once.
import assert from 'node:assert';
import {readFileSync} from 'node:fs';
let now = 0, timers = new Map(), next = 1;
const shown = [], library = {}, Module = {uiEmit() {}};
class Notification { static permission = 'granted'; constructor(title) { shown.push(`${title} ${now / 86400000}`); } close() {} }
const setTimer = (f, ms) => { timers.set(next, {f, at: now + (ms > 0x7fffffff ? 1 : ms)}); return next++; };
new Function('mergeInto', 'LibraryManager', 'Module', 'window', 'Notification', 'setTimeout', 'clearTimeout', 'Date', 'UTF8ToString',
  readFileSync(new URL('../../native/web/notifications.js', import.meta.url), 'utf8'))(
  (_, made) => Object.assign(library, made), {library}, Module, {Notification}, Notification, setTimer, id => timers.delete(id),
  {now: () => now}, text => text);
const run = until => {
  for (;;) {
    const due = [...timers].filter(([, t]) => t.at <= until).sort((a, b) => a[1].at - b[1].at)[0];
    if (!due) break;
    timers.delete(due[0]);
    now = due[1].at;
    due[1].f();
  }
  now = until;
};
const day = 86400;
library.notifications_native_schedule('far', 'far', '', 60 * day);
library.notifications_native_schedule('near', 'near', '', day);
library.notifications_native_schedule('gone', 'gone', '', 60 * day);
run(30 * day * 1000);
library.notifications_native_cancel('gone');
run(90 * day * 1000);
assert.deepEqual(shown, ['near 1', 'far 60']);
console.log('PASS notifications web');
