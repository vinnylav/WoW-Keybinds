# Raid Night Planner

Find a raid night that works for everyone. Someone names a planner for their guild or raid team and posts its link; every raider marks the hours they can play **in their own timezone**; everyone sees the overlap converted to **their** timezone, with the best nights ranked and who would be missing.

Lives at `/raid/` on the same GitHub Pages site as Keybind Atlas. No build step, no accounts.

## How it works

- `?g=<planner-id>` opens a planner. The front page makes new ones (`ashen-vanguard-k3x9pq` style ids, so they can't be guessed).
- A week is 336 half-hour slots in the raider's own timezone. The overlap view converts each raider's week for the actual calendar week shown, so daylight-saving changes (and the weeks when the US and Europe switch on different dates) come out right.
- "Raid overlap" shows a heat map, the best windows for the chosen raid length (with tank/healer/DPS counts), and, for a picked window, each raider's own local start and end time.
- Data is in Firebase Firestore. Each browser signs in anonymously and invisibly; a raider can only change their own row, and the planner's creator can edit or remove anyone and add people by hand. `firestore.rules` enforces that.
- Without a Firebase config the page runs in **demo mode**: planners only live in that browser.

## One-time Firebase setup (about 5 minutes)

1. Go to <https://console.firebase.google.com>, **Create a project** (any name, Google Analytics off is fine). The free Spark plan is enough.
2. **Build > Authentication > Get started**, then under **Sign-in method** enable **Anonymous**.
3. **Build > Firestore Database > Create database**. Pick a location near most of your players, start in **production mode**.
4. In Firestore, open the **Rules** tab, replace everything with the contents of [`firestore.rules`](firestore.rules), and **Publish**.
5. **Project settings** (gear icon) > **Your apps** > the `</>` (Web) button. Register an app (no Hosting needed). Copy the `firebaseConfig` object it shows into [`firebase-config.js`](firebase-config.js) as `window.RAID_FIREBASE = { ... };`.
6. **Authentication > Settings > Authorized domains**: add `vinnylav.github.io`.
7. Commit and push. The demo-mode banner disappears once the config is in.

The web config values aren't secrets (Firebase expects them in public pages); the security rules are what protect the data.

## Testing locally against the Firebase emulator

Add `&emu` (or `?emu`) to the URL to point the page at a local Auth emulator on 9099 and Firestore emulator on 8080 (`firebase emulators:start --only firestore,auth` with `firestore.rules`).
