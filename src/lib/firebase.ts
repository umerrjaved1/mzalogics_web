import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";

/**
 * Firebase web config. These values are public identifiers (they ship in
 * every browser bundle by design); access is controlled by Firebase security
 * rules, not by keeping them secret.
 */
export const firebaseConfig = {
  apiKey: "AIzaSyCEBL83zRibOSPYuFh46Y7VP_16oAbJuUQ",
  authDomain: "mzalogics-55eff.firebaseapp.com",
  projectId: "mzalogics-55eff",
  storageBucket: "mzalogics-55eff.firebasestorage.app",
  messagingSenderId: "484553737544",
  appId: "1:484553737544:web:3a4e1829ed317e89d99f7d",
  measurementId: "G-F5G3VFCE26",
};

/** One app instance, safe to call repeatedly (HMR, multiple components). */
export function getFirebaseApp(): FirebaseApp {
  return getApps().length ? getApp() : initializeApp(firebaseConfig);
}

let analyticsStarted = false;

/**
 * Starts Firebase Analytics in the browser only. Firebase loads gtag.js and
 * installs `window.gtag`, so the existing `track()` helper in
 * `lib/analytics.ts` reports into this property with no other changes.
 * Imported lazily so the SDK stays out of the initial page bundle.
 */
export async function startFirebaseAnalytics() {
  if (typeof window === "undefined" || analyticsStarted) return;
  analyticsStarted = true;
  const { getAnalytics, isSupported } = await import("firebase/analytics");
  if (!(await isSupported())) return;
  getAnalytics(getFirebaseApp());
}
