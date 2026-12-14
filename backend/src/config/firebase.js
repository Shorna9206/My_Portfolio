import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import admin from 'firebase-admin';

const backendDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

// Service account can come from (1) FIREBASE_SERVICE_ACCOUNT_JSON (single-line JSON, best for hosting),
// (2) a file at FIREBASE_SERVICE_ACCOUNT_PATH, or (3) backend/serviceAccountKey.json (easiest locally).
function loadServiceAccount() {
  let jsonError = null;
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (raw && raw.trim()) {
    try { return JSON.parse(raw.trim().replace(/^'|'$/g, '')); }
    catch { jsonError = new Error('FIREBASE_SERVICE_ACCOUNT_JSON in backend/.env is not valid JSON (remove that line, or paste the whole key on ONE line).'); }
  }
  const file = process.env.FIREBASE_SERVICE_ACCOUNT_PATH
    ? path.resolve(backendDir, process.env.FIREBASE_SERVICE_ACCOUNT_PATH)
    : path.join(backendDir, 'serviceAccountKey.json');
  if (fs.existsSync(file)) {
    if (jsonError) console.warn('[Firebase Admin] ' + jsonError.message + ' Using ' + path.basename(file) + ' instead.');
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  }
  throw jsonError || new Error('No Firebase service account found. Put your downloaded key at backend/serviceAccountKey.json (or set FIREBASE_SERVICE_ACCOUNT_JSON).');
}

let firebaseAdmin = null;
let firestore = null;
try {
  const serviceAccount = loadServiceAccount();
  if (serviceAccount.private_key) serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, '\n');
  if (!admin.apps.length) admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
  firebaseAdmin = admin;
  firestore = admin.firestore();
  console.log(`[Firebase Admin] connected to project "${serviceAccount.project_id}"`);
} catch (error) {
  console.error(`[Firebase Admin] ${error.message}`);
}
export { firebaseAdmin, firestore };