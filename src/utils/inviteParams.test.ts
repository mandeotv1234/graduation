import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGoogleCalendarUrl,
  generateIcsContent,
  getCountdownParts,
  parseInviteFromSearch,
} from './inviteParams';

test('parseInviteFromSearch extracts guest name from named params and shorthand query', () => {
  const fromName = parseInviteFromSearch('?name=Minh%20Anh');
  assert.equal(fromName.guestName, 'Minh Anh');
  assert.equal(fromName.displayGuestLabel, 'Minh Anh');
  assert.equal(fromName.hasCustomGuest, true);

  const fromToAndRole = parseInviteFromSearch('?to=Tu%E1%BA%A5n%20Ki%E1%BB%87t&role=Anh');
  assert.equal(fromToAndRole.displayGuestLabel, 'Anh Tuấn Kiệt');

  const fromShorthand = parseInviteFromSearch('?Th%E1%BA%A3o%20Vy');
  assert.equal(fromShorthand.guestName, 'Thảo Vy');
  assert.equal(fromShorthand.displayGuestLabel, 'Thảo Vy');
  assert.equal(fromShorthand.hasCustomGuest, true);
});

test('parseInviteFromSearch uses natural fallback without Người bạn thân mến', () => {
  const empty = parseInviteFromSearch('');
  assert.equal(empty.hasCustomGuest, false);
  assert.equal(empty.displayGuestLabel, 'bạn');
  assert.notEqual(empty.displayGuestLabel, 'Người bạn thân mến');
});

test('parseInviteFromSearch strips unsafe angle brackets and preserves autostart flag', () => {
  const dirty = parseInviteFromSearch('?autostart=1&name=%3Cscript%3EHo%C3%A0ng%20%20Nam%3C/script%3E');
  assert.equal(dirty.autostart, true);
  assert.equal(dirty.guestName, 'scriptHoàng Nam/script');
});

test('getCountdownParts calculates accurate remaining time and handles past date', () => {
  const targetMs = Date.parse('2026-12-06T13:30:00+07:00');
  const offsetMs = ((1 * 24 + 2) * 3600 + 3 * 60 + 4) * 1000;
  const parts = getCountdownParts(targetMs - offsetMs);

  assert.equal(parts.isPast, false);
  assert.equal(parts.days, 1);
  assert.equal(parts.hours, 2);
  assert.equal(parts.minutes, 3);
  assert.equal(parts.seconds, 4);

  const pastParts = getCountdownParts(targetMs + 60_000);
  assert.equal(pastParts.isPast, true);
});

test('calendar helpers generate valid ICS and Google Calendar URL for Huỳnh Mẫn', () => {
  const ics = generateIcsContent();
  assert.ok(ics.includes('Huỳnh Mẫn'));
  assert.ok(ics.includes('227 Nguyễn Văn Cừ'));
  assert.ok(ics.includes('DTSTART:20261206T063000Z'));

  const gcal = buildGoogleCalendarUrl();
  assert.ok(gcal.startsWith('https://calendar.google.com/calendar/render?'));
  assert.ok(gcal.includes('20261206T063000Z'));
});
