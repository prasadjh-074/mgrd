"""Extract Purple Line departures at MG Road from the community GTFS feed."""

import argparse
import csv
import io
import json
import zipfile
from collections import defaultdict
from pathlib import Path


def seconds(value):
    hours, minutes, seconds = map(int, value.split(":"))
    return hours * 3600 + minutes * 60 + seconds


def import_station(archive):
    def rows(name):
        with archive.open(name + ".txt") as stream:
            yield from csv.DictReader(io.TextIOWrapper(stream, encoding="utf-8-sig"))

    weekdays = ("sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday")
    feed = next(rows("feed_info"))
    stops = list(rows("stops"))
    station = next(stop["stop_id"] for stop in stops
                   if stop["stop_name"] == "Mahatma Gandhi Road" and stop["location_type"] == "1")
    platforms = {stop["stop_id"] for stop in stops
                 if stop["parent_station"] == station and stop["location_type"] in ("", "0")}
    departures = defaultdict(lambda: defaultdict(list))
    trips = {trip["trip_id"]: trip for trip in rows("trips") if trip["route_id"] == "PURPLE"}
    for stop in rows("stop_times"):
        trip = trips.get(stop["trip_id"])
        if stop["stop_id"] not in platforms or not trip or stop.get("pickup_type") == "1":
            continue
        headsign = stop["stop_headsign"] or trip["trip_headsign"]
        if headsign == "Mahatma Gandhi Road":
            continue
        direction = {"0": "challaghatta", "1": "whitefield"}[trip["direction_id"]]
        departures[trip["service_id"]][direction].append((seconds(stop["departure_time"]), headsign))

    return {
        "version": feed["feed_version"],
        "start": feed["feed_start_date"],
        "end": feed["feed_end_date"],
        "calendar": {
            row["service_id"]: {
                "start": row["start_date"],
                "end": row["end_date"],
                "days": [i for i, day in enumerate(weekdays) if row[day] == "1"],
            }
            for row in rows("calendar")
        },
        "exceptions": [[row["date"], row["service_id"], row["exception_type"] == "1"]
                       for row in rows("calendar_dates")],
        "departures": {
            service: {direction: sorted(set(times)) for direction, times in directions.items()}
            for service, directions in departures.items()
        },
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("gtfs_zip", type=Path)
    args = parser.parse_args()
    with zipfile.ZipFile(args.gtfs_zip) as archive:
        schedule = import_station(archive)
    if not schedule["departures"]:
        parser.error("No Purple Line departures found for MG Road")
    target = Path(__file__).resolve().parents[1] / "public" / "transit" / "mg-road-schedule.json"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(json.dumps(schedule, separators=(",", ":"), ensure_ascii=False) + "\n")
