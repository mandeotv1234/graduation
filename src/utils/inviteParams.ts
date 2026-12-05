import { GRADUATION_INFO } from '../data/graduationData';

export interface ParsedInviteParams {
  guestName: string;
  salutation: string;
  displayGuestLabel: string;
  hasCustomGuest: boolean;
  autostart: boolean;
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

const MAX_GUEST_NAME_LENGTH = 60;
const MAX_SALUTATION_LENGTH = 20;
const RESERVED_KEYS = new Set(['autostart', 'open', 'role', 'xungho', 'prefix']);

/**
 * Removes control characters and collapses excessive whitespace so dynamic
 * URL parameters always render cleanly and safely.
 */
export function sanitizeParamText(raw: string | null, maxLength: number): string {
  if (!raw) return '';
  return raw
    .replace(/[\u0000-\u001F\u007F<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Parses guest name from URL query string.
 * Supports ?name=, ?to=, ?guest=, ?ten=, ?khach=, ?ban=, optional ?role= / ?xungho=,
 * and even shorthand bare query like ?Minh%20Anh.
 */
export function parseInviteFromSearch(search: string): ParsedInviteParams {
  const params = new URLSearchParams(search);

  let rawName =
    params.get('name') ??
    params.get('to') ??
    params.get('guest') ??
    params.get('ten') ??
    params.get('khach') ??
    params.get('ban') ??
    '';

  // Support shorthand URLs like /?Minh%20Anh (key present with empty value)
  if (!rawName) {
    for (const [key, value] of params.entries()) {
      if (value === '' && !RESERVED_KEYS.has(key.toLowerCase())) {
        rawName = key;
        break;
      }
    }
  }

  const rawRole =
    params.get('role') ??
    params.get('xungho') ??
    params.get('prefix') ??
    '';

  const guestName = sanitizeParamText(rawName, MAX_GUEST_NAME_LENGTH);
  const salutation = sanitizeParamText(rawRole, MAX_SALUTATION_LENGTH);
  const hasCustomGuest = guestName.length > 0;

  let displayGuestLabel = 'bạn';
  if (hasCustomGuest) {
    if (
      salutation &&
      !guestName.toLowerCase().startsWith(salutation.toLowerCase())
    ) {
      displayGuestLabel = `${salutation} ${guestName}`;
    } else {
      displayGuestLabel = guestName;
    }
  }

  const autostart =
    params.get('autostart') === '1' || params.get('open') === '1';

  return {
    guestName,
    salutation,
    displayGuestLabel,
    hasCustomGuest,
    autostart,
  };
}

/**
 * Computes remaining countdown components until the ceremony timestamp.
 */
export function getCountdownParts(
  nowMs: number,
  targetIso: string = GRADUATION_INFO.ceremonyIso
): CountdownParts {
  const targetMs = Date.parse(targetIso);
  const diffMs = targetMs - nowMs;

  if (!Number.isFinite(diffMs) || diffMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isPast: false };
}

function toIcsUtcString(isoString: string): string {
  const date = new Date(isoString);
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

/**
 * Generates an RFC 5545 .ics calendar file string for Huỳnh Mẫn's graduation ceremony.
 */
export function generateIcsContent(): string {
  const dtStart = toIcsUtcString(GRADUATION_INFO.ceremonyIso);
  const dtEnd = toIcsUtcString(GRADUATION_INFO.ceremonyEndIso);

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Huynh Man Graduation//FIT HCMUS//VI',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:huynh-man-22120201-graduation@fit.hcmus.edu.vn',
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:Lễ Tốt Nghiệp của ${GRADUATION_INFO.graduateName}`,
    `LOCATION:${GRADUATION_INFO.venueFull}`,
    `DESCRIPTION:Chung vui lễ tốt nghiệp cùng Tân Cử Nhân ${GRADUATION_INFO.graduateName} - ${GRADUATION_INFO.faculty}, ${GRADUATION_INFO.university}.`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

/**
 * Builds a Google Calendar quick-add event URL.
 */
export function buildGoogleCalendarUrl(): string {
  const dtStart = toIcsUtcString(GRADUATION_INFO.ceremonyIso);
  const dtEnd = toIcsUtcString(GRADUATION_INFO.ceremonyEndIso);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Lễ Tốt Nghiệp của ${GRADUATION_INFO.graduateName}`,
    dates: `${dtStart}/${dtEnd}`,
    location: GRADUATION_INFO.venueFull,
    details: `Tham dự lễ tốt nghiệp cùng Tân Cử Nhân ${GRADUATION_INFO.graduateName} tại ${GRADUATION_INFO.venueRoom}, ${GRADUATION_INFO.venueCampus}.`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
