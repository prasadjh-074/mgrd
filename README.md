# MGRD · Drop 001

This local project uses the React source, compiled styles, and artwork recovered from the MGRD Emergent preview. The esbuild setup recreates the local build. The five scenes, spinning monogram, product reveal, and checkout form are in `frontend/src`.

## Run locally

```sh
cd frontend
npm ci
npm start
```

Open http://127.0.0.1:4173. Use `npm run build` to generate the static site in `frontend/dist`.

The checkout form can be previewed locally. The payment button requires `REACT_APP_BACKEND_URL` for the original orders and payment verification endpoints. The original backend and server configuration require a source export from Emergent.

## Metro departure estimates

The board uses the Bengaluru clock and a local timetable for MG Road on the Purple Line. It accounts for calendar exceptions, short-turn destinations, and the timetable's validity period. For an existing verified live endpoint, set `REACT_APP_BMRCL_LIVE_URL` before building.

To refresh the bundled schedule, download the current GTFS ZIP and run `python3 scripts/import-metro.py /path/to/bmrcl.zip` from `frontend`, then rebuild. The local dataset is a station excerpt derived from the community GTFS prepared by Vonter from BMRCL timetables. The JSON and ODbL license are in `frontend/public/transit`. [Source and estimation method](https://github.com/Vonter/bmrcl-gtfs#caveat) · [Official BMRCL timetable](https://www.bmrc.co.in/metro-timings/)
