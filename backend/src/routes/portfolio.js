import { Router } from 'express';
import { firestore, firebaseAdmin } from '../config/firebase.js';
import { requireAdmin } from '../middleware/auth.js';
import { PORTFOLIO_COLLECTION, PORTFOLIO_DOCUMENT } from '../models/Portfolio.js';

const router = Router();
const ALLOWED = ['profile', 'site', 'education', 'experiences', 'skills', 'projects', 'publications', 'awards', 'workshops', 'leadership', 'references', 'services', 'coursework', 'hobbies'];
const ITEM_LISTS = ['education', 'experiences', 'projects', 'publications', 'awards', 'workshops', 'leadership', 'references', 'services'];

// Keep only known sections so arbitrary data cannot be written to the document.
function cleanContent(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  const out = {};
  for (const key of ALLOWED) if (input[key] !== undefined && input[key] !== null) out[key] = input[key];
  return out;
}
// Items an administrator marked as "draft" must never reach the public API.
function withoutDrafts(content) {
  if (!content) return content;
  const out = { ...content };
  for (const key of ITEM_LISTS) {
    if (Array.isArray(out[key])) out[key] = out[key].filter((item) => !(item && typeof item === 'object' && !Array.isArray(item) && item.status === 'draft'));
  }
  return out;
}
const docRef = () => firestore.collection(PORTFOLIO_COLLECTION).doc(PORTFOLIO_DOCUMENT);
const guard = (res) => { if (!firestore || !firebaseAdmin) { res.status(503).json({ error: 'Firebase is not configured on the API.' }); return false; } return true; };

// Public: published content only, with draft items removed.
router.get('/', async (_req, res, next) => {
  try {
    if (!guard(res)) return;
    const snap = await docRef().get();
    const data = snap.exists ? snap.data() : {};
    res.set('Cache-Control', 'no-store');
    res.json({ content: withoutDrafts(data.content || null), updatedAt: data.updatedAt?.toDate?.() || null });
  } catch (error) { next(error); }
});

// Admin: everything needed to open the editor in one call (published + private draft, unfiltered).
router.get('/admin', requireAdmin, async (_req, res, next) => {
  try {
    if (!guard(res)) return;
    const snap = await docRef().get();
    const d = snap.exists ? snap.data() : {};
    res.set('Cache-Control', 'no-store');
    res.json({
      content: d.content || null, draft: d.draft || null,
      updatedAt: d.updatedAt?.toDate?.() || null, draftUpdatedAt: d.draftUpdatedAt?.toDate?.() || null,
    });
  } catch (error) { next(error); }
});

router.put('/draft', requireAdmin, async (req, res, next) => {
  try {
    if (!guard(res)) return;
    const draft = cleanContent(req.body?.draft);
    if (!draft) return res.status(400).json({ error: 'A valid draft object is required.' });
    await docRef().set({ draft, draftUpdatedBy: req.admin.email || req.admin.uid, draftUpdatedAt: firebaseAdmin.firestore.FieldValue.serverTimestamp() }, { merge: true });
    res.json({ message: 'Draft saved privately.' });
  } catch (error) { next(error); }
});

router.delete('/draft', requireAdmin, async (_req, res, next) => {
  try {
    if (!guard(res)) return;
    const FieldValue = firebaseAdmin.firestore.FieldValue;
    await docRef().set({ draft: FieldValue.delete(), draftUpdatedAt: FieldValue.delete(), draftUpdatedBy: FieldValue.delete() }, { merge: true });
    res.json({ message: 'Draft discarded.' });
  } catch (error) { next(error); }
});

// Publish: replaces the live content with the supplied content and clears the draft.
router.put('/', requireAdmin, async (req, res, next) => {
  try {
    if (!guard(res)) return;
    const content = cleanContent(req.body?.content);
    if (!content) return res.status(400).json({ error: 'A valid content object is required.' });
    const FieldValue = firebaseAdmin.firestore.FieldValue;
    await docRef().set({
      content, updatedBy: req.admin.email || req.admin.uid, updatedAt: FieldValue.serverTimestamp(),
      draft: FieldValue.delete(), draftUpdatedAt: FieldValue.delete(), draftUpdatedBy: FieldValue.delete(),
    }, { merge: true });
    const saved = (await docRef().get()).data() || {};
    res.json({ message: 'Portfolio published successfully.', content: saved.content, updatedAt: saved.updatedAt?.toDate?.() || null });
  } catch (error) { next(error); }
});

export default router;
