import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

// بيقرا الـ Service Account من FIREBASE_SERVICE_ACCOUNT (JSON كامل، أو base64 للـ JSON)
function credential() {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!raw) return null;
  const json = raw.trim().startsWith("{") ? raw : Buffer.from(raw, "base64").toString("utf8");
  const sa = JSON.parse(json);
  if (sa.private_key) sa.private_key = sa.private_key.replace(/\\n/g, "\n");
  return cert(sa);
}

export const firebaseConfigured = () => Boolean(process.env.FIREBASE_SERVICE_ACCOUNT);

function app() {
  if (getApps().length) return getApps()[0];
  const c = credential();
  if (!c) throw new Error("FIREBASE_SERVICE_ACCOUNT is not set");
  return initializeApp({ credential: c });
}
export const adminAuth = () => getAuth(app());
export const adminDb = () => getFirestore(app());
