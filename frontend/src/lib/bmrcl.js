import schedule from "../../public/transit/mg-road-schedule.json";

export const BMRCL_URL = "https://www.bmrc.co.in/metro-timings/";
export const TIMETABLE_SOURCE = "https://github.com/Vonter/bmrcl-gtfs";
export const TIMETABLE_DATE = schedule.version.replace(/^(\d{4})(\d{2})(\d{2})$/, "$1-$2-$3");

export const DIRECTIONS = [
  { id: "whitefield", label: "Whitefield (Kadugodi)" },
  { id: "challaghatta", label: "Challaghatta" },
];

const LIVE_URL = process.env.REACT_APP_BMRCL_LIVE_URL;
const LIVE_TIMEOUT_MS = 4000;
const LIVE_MAX_AGE_MS = 60000;

const IST_OFFSET = 330 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "UTC", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});
const dateKey = (time) => new Date(time).toISOString().slice(0, 10).replaceAll("-", "");

function activeServices(day) {
  const key = dateKey(day);
  if (key < schedule.start || key > schedule.end) return [];
  const weekday = new Date(day).getUTCDay();
  const active = new Set(Object.entries(schedule.calendar)
    .filter(([, service]) => key >= service.start && key <= service.end && service.days.includes(weekday))
    .map(([service]) => service));
  for (const [date, service, added] of schedule.exceptions) {
    if (date !== key) continue;
    if (added) active.add(service);
    else active.delete(service);
  }
  return [...active];
}

export function timetableArrivals(now = new Date()) {
  const localTime = now.getTime() + IST_OFFSET;
  const date = dateKey(localTime);
  if (date < schedule.start || date > schedule.end) return [];
  const midnight = Math.floor(localTime / DAY_MS) * DAY_MS;
  const serviceDays = [midnight - DAY_MS, midnight, midnight + DAY_MS];
  return DIRECTIONS.map((d) => {
    const next = serviceDays.flatMap((day) => activeServices(day).flatMap((id) =>
      (schedule.departures[id]?.[d.id] || []).map(([seconds, destination]) =>
        ({ time: day + seconds * 1000, destination }))))
      .filter(({ time }) => time >= localTime)
      .sort((a, b) => a.time - b.time);
    const first = next[0];
    const upcoming = next.filter(({ time }) => time - localTime <= 60 * 60 * 1000).slice(0, 2);
    return {
      ...d,
      kind: "timetable",
      inService: upcoming.length > 0,
      firstTrain: first ? clock.format(first.time) : undefined,
      firstTrainTomorrow: first ? first.time >= midnight + DAY_MS : false,
      etaMinutes: upcoming.map(({ time }) => Math.ceil((time - localTime) / 60000)),
      destinations: upcoming.map(({ destination }) => destination),
    };
  });
}

async function fetchLive() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), LIVE_TIMEOUT_MS);
  try {
    const res = await fetch(LIVE_URL, { signal: controller.signal, cache: "no-store" });
    if (!res.ok) throw new Error(`live source ${res.status}`);
    const data = await res.json();
    const age = Date.now() - new Date(data.generatedAt).getTime();
    if (!(age >= 0 && age <= LIVE_MAX_AGE_MS)) throw new Error("live payload is stale");
    return DIRECTIONS.map((d) => {
      const etas = (data.arrivals || [])
        .filter((a) => a.direction === d.id && Number.isFinite(a.etaSeconds) && a.etaSeconds >= 0)
        .map((a) => Math.ceil(a.etaSeconds / 60))
        .sort((a, b) => a - b);
      if (!etas.length) throw new Error("live payload missing a direction");
      return { ...d, kind: "live", inService: true, etaMinutes: etas.slice(0, 2) };
    });
  } finally {
    clearTimeout(timer);
  }
}

export async function getArrivals(now = new Date()) {
  const offline = typeof navigator !== "undefined" && navigator.onLine === false;
  if (LIVE_URL && !offline) {
    try {
      return { source: "live", arrivals: await fetchLive() };
    } catch {
      // A valid local schedule still works if the live provider drops out.
    }
  }
  const arrivals = timetableArrivals(now);
  const source = arrivals.length ? (offline ? "offline" : "timetable") : "unavailable";
  return { source, arrivals };
}
