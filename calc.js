'use strict';

// New Zealand Residential Tenancies Act 1986 & Amendment Act 2024/2025 constants.
// Pure UTC calendar math and NZD rounding — zero DOM or browser dependencies.
const RTA_RULES = Object.freeze({
  maxGeneralBondWeeks: 4,
  maxPetBondWeeks: 2, // Effective 1 Dec 2025 (s 18A RTA)
  maxRentAdvanceWeeks: 2, // s 23 RTA
  rentIncreaseMinMonths: 12, // s 24 RTA
  standardNoticeDays: 60, // s 24 RTA
  boardingNoticeDays: 28, // s 66G RTA
  serviceMethods: Object.freeze({
    instant: 0, // In person or email at/before 5:00 PM
    emailAfter5: 1, // Email after 5:00 PM -> next working day
    letterbox: 2, // Letterbox or door -> 2 working days
    post: 4 // NZ Post -> 4 working days
  })
});

const DAY_MS = 86_400_000;

function roundCents(n) {
  return Math.round(n * 100) / 100;
}

function clampNumber(value, min, max, fallback) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, num));
}

function parseISOParts(str) {
  if (typeof str !== 'string') return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str.trim());
  if (!match) return null;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  if (m < 1 || m > 12 || d < 1 || d > 31) return null;
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
    return null;
  }
  return { y, m, d, ms: dt.getTime() };
}

function isValidISODate(str) {
  return parseISOParts(str) !== null;
}

function formatISODateUTC(ms) {
  const dt = new Date(ms);
  const y = String(dt.getUTCFullYear()).padStart(4, '0');
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDaysISO(iso, days) {
  const parts = parseISOParts(iso);
  if (!parts) return null;
  return formatISODateUTC(parts.ms + Math.trunc(days) * DAY_MS);
}

function addMonthsISO(iso, months) {
  const parts = parseISOParts(iso);
  if (!parts) return null;
  const totalMonths = (parts.y * 12 + (parts.m - 1)) + Math.trunc(months);
  const ny = Math.floor(totalMonths / 12);
  const nm = ((totalMonths % 12) + 12) % 12 + 1;
  const maxDay = new Date(Date.UTC(ny, nm, 0)).getUTCDate();
  const nd = Math.min(parts.d, maxDay);
  return `${String(ny).padStart(4, '0')}-${String(nm).padStart(2, '0')}-${String(nd).padStart(2, '0')}`;
}

// Excludes Saturday (6) and Sunday (0); statutory/regional public holidays vary by NZ region.
function addWorkingDaysISO(iso, workingDays) {
  const parts = parseISOParts(iso);
  if (!parts) return null;
  let remaining = Math.max(0, Math.trunc(workingDays));
  let ms = parts.ms;
  while (remaining > 0) {
    ms += DAY_MS;
    const dow = new Date(ms).getUTCDay();
    if (dow !== 0 && dow !== 6) remaining--;
  }
  return formatISODateUTC(ms);
}

function diffDaysISO(laterISO, earlierISO) {
  const a = parseISOParts(laterISO);
  const b = parseISOParts(earlierISO);
  if (!a || !b) return null;
  return Math.round((a.ms - b.ms) / DAY_MS);
}

function defaultDates(anchorISO = '2026-04-15') {
  const base = isValidISODate(anchorISO) ? anchorISO : '2026-04-15';
  const lastIncreaseDate = addMonthsISO(base, -11);
  const noticeSentDate = base;
  const proposedDate = addDaysISO(base, 65);
  return { lastIncreaseDate, noticeSentDate, proposedDate };
}

function normalizeConfig(raw = {}, anchorISO = '2026-04-15') {
  const input = raw && typeof raw === 'object' ? raw : {};
  const dates = defaultDates(anchorISO);
  const weeklyRent = roundCents(clampNumber(input.weeklyRent, 50, 20000, 650));
  const hasPetBond = Boolean(input.hasPetBond);
  const maxBond = roundCents(weeklyRent * (RTA_RULES.maxGeneralBondWeeks + (hasPetBond ? RTA_RULES.maxPetBondWeeks : 0)));
  const maxAdv = roundCents(weeklyRent * RTA_RULES.maxRentAdvanceWeeks);

  const askedBond = input.askedBond === undefined
    ? maxBond
    : roundCents(clampNumber(input.askedBond, 0, 100000, maxBond));
  const askedAdvance = input.askedAdvance === undefined
    ? maxAdv
    : roundCents(clampNumber(input.askedAdvance, 0, 100000, maxAdv));
  const newWeeklyRent = input.newWeeklyRent === undefined
    ? roundCents(weeklyRent + 40)
    : roundCents(clampNumber(input.newWeeklyRent, 50, 20000, roundCents(weeklyRent + 40)));

  const serviceMethod = Object.hasOwn(RTA_RULES.serviceMethods, input.serviceMethod)
    ? input.serviceMethod
    : 'instant';
  const tenancyType = input.tenancyType === 'boarding' ? 'boarding' : 'standard';
  const mode = input.mode === 'increase' ? 'increase' : 'bond';

  return {
    schemaVersion: 1,
    mode,
    weeklyRent,
    hasPetBond,
    askedBond,
    askedAdvance,
    lastIncreaseDate: isValidISODate(input.lastIncreaseDate) ? input.lastIncreaseDate : dates.lastIncreaseDate,
    noticeSentDate: isValidISODate(input.noticeSentDate) ? input.noticeSentDate : dates.noticeSentDate,
    serviceMethod,
    tenancyType,
    proposedDate: isValidISODate(input.proposedDate) ? input.proposedDate : dates.proposedDate,
    newWeeklyRent
  };
}

function evaluateMoveIn(rawConfig, anchorISO) {
  const cfg = normalizeConfig(rawConfig, anchorISO);
  const maxGeneralBond = roundCents(cfg.weeklyRent * RTA_RULES.maxGeneralBondWeeks);
  const maxPetBond = cfg.hasPetBond ? roundCents(cfg.weeklyRent * RTA_RULES.maxPetBondWeeks) : 0;
  const maxTotalBond = roundCents(maxGeneralBond + maxPetBond);
  const maxAdvance = roundCents(cfg.weeklyRent * RTA_RULES.maxRentAdvanceWeeks);
  const maxTotalUpfront = roundCents(maxTotalBond + maxAdvance);

  const bondExcess = roundCents(cfg.askedBond - maxTotalBond);
  const advanceExcess = roundCents(cfg.askedAdvance - maxAdvance);
  const totalAsked = roundCents(cfg.askedBond + cfg.askedAdvance);
  const totalExcess = roundCents(totalAsked - maxTotalUpfront);

  const bondOver = bondExcess > 0.005;
  const advanceOver = advanceExcess > 0.005;

  const bondWeeksEq = cfg.weeklyRent > 0 ? Math.round((cfg.askedBond / cfg.weeklyRent) * 100) / 100 : 0;
  const advanceWeeksEq = cfg.weeklyRent > 0 ? Math.round((cfg.askedAdvance / cfg.weeklyRent) * 100) / 100 : 0;

  return {
    config: cfg,
    maxGeneralBond,
    maxPetBond,
    maxTotalBond,
    maxAdvance,
    maxTotalUpfront,
    askedBond: cfg.askedBond,
    askedAdvance: cfg.askedAdvance,
    totalAsked,
    bondExcess,
    advanceExcess,
    totalExcess,
    bondOver,
    advanceOver,
    compliant: !bondOver && !advanceOver,
    bondWeeksEq,
    advanceWeeksEq
  };
}

function evaluateRentIncrease(rawConfig, anchorISO) {
  const cfg = normalizeConfig(rawConfig, anchorISO);
  const workingDays = RTA_RULES.serviceMethods[cfg.serviceMethod] ?? 0;
  const noticeDays = cfg.tenancyType === 'boarding'
    ? RTA_RULES.boardingNoticeDays
    : RTA_RULES.standardNoticeDays;

  const servedDate = addWorkingDaysISO(cfg.noticeSentDate, workingDays);
  // Notice period starts the day after notice is deemed served; effective date is after all N days elapse.
  const noticeEarliestDate = addDaysISO(servedDate, noticeDays + 1);
  const twelveMonthEarliestDate = addMonthsISO(cfg.lastIncreaseDate, RTA_RULES.rentIncreaseMinMonths);
  const earliestLegalDate = noticeEarliestDate >= twelveMonthEarliestDate
    ? noticeEarliestDate
    : twelveMonthEarliestDate;

  let limitingRule = 'both';
  if (twelveMonthEarliestDate > noticeEarliestDate) limitingRule = '12month';
  else if (noticeEarliestDate > twelveMonthEarliestDate) limitingRule = 'notice';

  const proposedDiffDays = diffDaysISO(cfg.proposedDate, earliestLegalDate);
  const meets12Month = cfg.proposedDate >= twelveMonthEarliestDate;
  const meetsNotice = cfg.proposedDate >= noticeEarliestDate;
  const proposedValid = proposedDiffDays !== null && proposedDiffDays >= 0;

  const rentDelta = roundCents(cfg.newWeeklyRent - cfg.weeklyRent);
  const increasePct = cfg.weeklyRent > 0 ? Math.round((rentDelta / cfg.weeklyRent) * 1000) / 10 : 0;
  const maxGeneralTopUp = rentDelta > 0 ? roundCents(rentDelta * RTA_RULES.maxGeneralBondWeeks) : 0;
  const maxPetTopUp = rentDelta > 0 && cfg.hasPetBond ? roundCents(rentDelta * RTA_RULES.maxPetBondWeeks) : 0;
  const maxTotalTopUp = roundCents(maxGeneralTopUp + maxPetTopUp);

  return {
    config: cfg,
    workingDays,
    noticeDays,
    servedDate,
    noticeEarliestDate,
    twelveMonthEarliestDate,
    earliestLegalDate,
    limitingRule,
    proposedDate: cfg.proposedDate,
    proposedDiffDays,
    meets12Month,
    meetsNotice,
    proposedValid,
    rentDelta,
    increasePct,
    maxGeneralTopUp,
    maxPetTopUp,
    maxTotalTopUp
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    RTA_RULES,
    isValidISODate,
    addDaysISO,
    addMonthsISO,
    addWorkingDaysISO,
    diffDaysISO,
    defaultDates,
    normalizeConfig,
    evaluateMoveIn,
    evaluateRentIncrease
  };
}
