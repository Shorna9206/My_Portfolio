import { useState } from "react";
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, sendPasswordResetEmail } from "firebase/auth";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { auth } from "../firebase";

export default function Login({ initialError = "" }) {
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false); const [error, setError] = useState(initialError); const [info, setInfo] = useState("");
  const wrap = async (fn) => { setBusy(true); setError(""); setInfo(""); try { await fn(); } catch (e) { setError(msg(e)); } finally { setBusy(false); } };
  const msg = (e) => ["auth/invalid-credential", "auth/wrong-password", "auth/user-not-found"].includes(e.code) ? "Email or password is incorrect." : e.code === "auth/popup-closed-by-user" ? "Google sign-in was cancelled." : e.message || "Something went wrong.";
  return <div className="login">
    <div className="login-art"><div className="login-copy">
      <span className="eyebrow">Portfolio studio</span>
      <h1>Make your work <em>tell its story.</em></h1>
      <p>A private workspace to keep your portfolio accurate, current and entirely yours.</p>
      <div className="login-foot"><ShieldCheck size={15} /> Protected by Firebase Authentication + admin claims</div>
    </div></div>
    <form className="login-card" onSubmit={(e) => { e.preventDefault(); wrap(() => signInWithEmailAndPassword(auth, email.trim(), password)); }}>
      <div className="brand-mark">RS</div>
      <h2>Welcome back</h2><p className="muted">Sign in with your administrator account.</p>
      <label>Email address<input type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></label>
      <label>Password<input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Your password" /></label>
      <button type="button" className="link-btn right" disabled={busy} onClick={() => email.trim() ? wrap(async () => { await sendPasswordResetEmail(auth, email.trim()); setInfo("Password reset email sent — check your inbox and spam folder."); }) : setError("Enter your email first, then choose “Forgot password”.")}>Forgot password?</button>
      {error && <div className="notice error">{error}</div>}{info && <div className="notice success">{info}</div>}
      <button className="btn primary full" disabled={busy}>{busy ? "Signing in…" : "Sign in"} <ArrowRight size={16} /></button>
      <div className="or"><span>or</span></div>
      <button type="button" className="btn full" disabled={busy} onClick={() => wrap(() => { const p = new GoogleAuthProvider(); p.setCustomParameters({ prompt: "select_account" }); return signInWithPopup(auth, p); })}><b className="g">G</b> Continue with Google</button>
      <p className="fine">Access is limited to accounts with the Firebase <code>admin: true</code> claim.</p>
    </form>
  </div>;
}
