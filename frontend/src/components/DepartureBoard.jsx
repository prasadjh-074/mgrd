import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BMRCL_URL, DIRECTIONS, TIMETABLE_DATE, TIMETABLE_SOURCE, getArrivals } from "@/lib/bmrcl";
import { ASSETS } from "@/lib/scenes";

const CLOCK = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

const NOTICE = {
  offline: "Offline timetable estimates. For current service, check",
  unavailable: "Departure estimates unavailable. For current service, check",
  timetable: "Estimated station departures. For current service, check",
  live: "Real-time predictions. Service notices are on",
};

const Eta = ({ arrival }) => {
  if (!arrival) return <span className="eta dim">—</span>;
  if (!arrival.inService) {
    return <span className="eta dim">
      {arrival.firstTrain
        ? `Next train ${arrival.firstTrain}${arrival.firstTrainTomorrow ? " tomorrow" : ""}`
        : "No departures listed"}
    </span>;
  }
  const [next, after] = arrival.etaMinutes;
  const [destination, nextDestination] = arrival.destinations || [];
  const approx = arrival.kind === "live" ? "" : "~";
  return (
    <span className="eta">
      <b>{next <= 0 ? "Due" : `${approx}${next} min`}{destination && destination !== arrival.label ? ` · ${destination}` : ""}</b>
      {after !== undefined && <i>then {approx}{after} min{nextDestination && nextDestination !== arrival.label ? ` · ${nextDestination}` : ""}</i>}
    </span>
  );
};

export const DepartureBoard = () => {
  const [now, setNow] = useState(() => new Date());
  const [data, setData] = useState({ source: "loading", arrivals: [] });

  useEffect(() => {
    const tick = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(tick);
  }, []);

  useEffect(() => {
    let alive = true;
    const load = () => getArrivals().then((d) => alive && setData(d));
    load();
    const poll = setInterval(load, 15000);
    window.addEventListener("online", load);
    window.addEventListener("offline", load);
    return () => {
      alive = false;
      clearInterval(poll);
      window.removeEventListener("online", load);
      window.removeEventListener("offline", load);
    };
  }, []);

  return (
    <div className="board-wrap">
      <motion.div
        className="board-intro"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="kn">ನಮ್ಮ ಮೆಟ್ರೋ</span>
        <h3>Next train out</h3>
        <p>Overhead, the Purple Line keeps time. Two directions, one platform level above the road.</p>
      </motion.div>

      <div className="board" data-testid="departure-board" data-source={data.source}>
        <div className="board-head">
          <span className="board-token-wrap">
            <img className="board-token" src={ASSETS.monogram} alt="" />
          </span>
          <div className="board-station">
            <b>MG Road</b>
            <span>Namma Metro · Purple Line</span>
          </div>
          <time className="board-clock" data-testid="board-clock">
            {CLOCK.format(now)} <i>IST</i>
          </time>
        </div>

        <ul className="board-rows">
          {DIRECTIONS.map((d) => {
            const arrival = data.arrivals.find((a) => a.id === d.id);
            const live = arrival?.kind === "live";
            return (
              <li key={d.id} data-testid={`board-row-${d.id}`}>
                <span className="line-dot" aria-hidden="true" />
                <span className="dest">
                  <small>Towards</small>
                  {d.label}
                </span>
                <Eta arrival={arrival} />
                {arrival && (
                  <span className={`badge ${live ? "badge-live" : ""}`} data-testid={`board-badge-${d.id}`}>
                    {live ? "Live" : "Timetable estimate"}
                  </span>
                )}
              </li>
            );
          })}
        </ul>

        {data.source !== "loading" && (
          <p className={`board-note note-${data.source}`} data-testid="board-note">
            {NOTICE[data.source]}{" "}
            <a href={BMRCL_URL} target="_blank" rel="noopener noreferrer" data-testid="metro-fallback-link">
              BMRCL timetables <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            {(data.source === "timetable" || data.source === "offline") && (
              <> · <a href={TIMETABLE_SOURCE} target="_blank" rel="noopener noreferrer">
                Community GTFS, {TIMETABLE_DATE}
              </a></>
            )}
          </p>
        )}
      </div>
    </div>
  );
};
