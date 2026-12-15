"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth, devBypass } from "./firebase-client";
import { api, setTokenGetter } from "./api";
import { SECTIONS } from "./schema";

const Ctx = createContext(null);
export const useAdmin = () => useContext(Ctx);

const authError = (code) =>
  ({
    "auth/invalid-credential": "الإيميل أو كلمة المرور غير صحيحة",
    "auth/wrong-password": "الإيميل أو كلمة المرور غير صحيحة",
    "auth/user-not-found": "الإيميل أو كلمة المرور غير صحيحة",
    "auth/invalid-email": "صيغة الإيميل غير صحيحة",
    "auth/too-many-requests": "محاولات كثيرة. انتظر قليلاً ثم حاول مرة أخرى",
    "auth/network-request-failed": "مشكلة في الاتصال بالإنترنت",
  })[code] || "تعذّر تسجيل الدخول";

function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg({ type: "", text: "" });
    try {
      await signInWithEmailAndPassword(auth(), email.trim(), pass);
    } catch (err) {
      setMsg({ type: "err", text: authError(err.code) });
      setBusy(false);
    }
  };
  const reset = async () => {
    if (!email) return setMsg({ type: "err", text: "اكتب الإيميل أولاً" });
    try {
      await sendPasswordResetEmail(auth(), email.trim());
      setMsg({ type: "ok", text: "تم إرسال رابط تغيير كلمة المرور إلى إيميلك" });
    } catch (err) {
      setMsg({ type: "err", text: authError(err.code) });
    }
  };
  return (
    <main className="login">
      <form onSubmit={submit} className="login-card">
        <h1>لوحة التحكم</h1>
        <p className="sub">نورهان جمال · Portfolio</p>
        <label>الإيميل<input type="email" dir="ltr" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label>كلمة المرور<input type="password" dir="ltr" autoComplete="current-password" required value={pass} onChange={(e) => setPass(e.target.value)} /></label>
        {msg.text ? <p className={msg.type === "ok" ? "ok" : "err"} role="alert">{msg.text}</p> : null}
        <button className="btn primary" disabled={busy}>{busy ? "جاري الدخول…" : "تسجيل الدخول"}</button>
        <button type="button" className="link" onClick={reset}>نسيت كلمة المرور؟</button>
      </form>
    </main>
  );
}

export default function AdminProvider({ children }) {
  const [state, setState] = useState(devBypass ? "in" : "loading");
  const [user, setUser] = useState(devBypass ? { email: "dev@local" } : null);
  const [content, setContent] = useState(null);
  const [loadErr, setLoadErr] = useState("");
  const [menu, setMenu] = useState(false);
  const path = usePathname();

  useEffect(() => {
    if (devBypass) return;
    let unsub = () => {};
    try {
      const a = auth();
      setTokenGetter(async () => (a.currentUser ? a.currentUser.getIdToken() : null));
      unsub = onAuthStateChanged(a, (u) => {
        setUser(u);
        setState(u ? "in" : "out");
        if (!u) setContent(null);
      });
    } catch {
      setState("misconfigured");
    }
    return unsub;
  }, []);

  const load = useCallback(async () => {
    setLoadErr("");
    try {
      setContent(await api("/api/admin/content"));
    } catch (e) {
      setLoadErr(e.message);
    }
  }, []);
  useEffect(() => {
    if (state === "in") load();
  }, [state, load]);
  useEffect(() => setMenu(false), [path]);

  if (state === "loading") return <div className="center">جاري التحميل…</div>;
  if (state === "misconfigured") return <div className="center err">إعدادات Firebase ناقصة (NEXT_PUBLIC_FIREBASE_*). راجع ملف ADMIN-SETUP.md</div>;
  if (state === "out") return <Login />;

  const applySaved = (updates) => setContent((c) => ({ ...c, ...updates }));
  return (
    <Ctx.Provider value={{ content, applySaved, reload: load, user }}>
      <div className="shell">
        <header className="top">
          <button className="burger" aria-label="القائمة" onClick={() => setMenu((m) => !m)}>☰</button>
          <strong>لوحة التحكم</strong>
        </header>
        <aside className={`side ${menu ? "open" : ""}`}>
          <Link href="/admin" className="brand">لوحة التحكم<small>نورهان جمال · Portfolio</small></Link>
          <nav>
            <Link href="/admin" className={path === "/admin" ? "on" : ""}>🏁 الرئيسية</Link>
            {SECTIONS.map((s) => (
              <Link key={s.id} href={`/admin/${s.id}`} className={path === `/admin/${s.id}` ? "on" : ""}>{s.icon} {s.title}</Link>
            ))}
          </nav>
          <div className="side-foot">
            <a href="/" target="_blank" rel="noopener">عرض الموقع ↗</a>
            <small dir="ltr">{user?.email}</small>
            {!devBypass ? <button className="btn" onClick={() => signOut(auth())}>تسجيل الخروج</button> : <small>وضع التطوير المحلي</small>}
          </div>
        </aside>
        <main className="main">
          {loadErr ? (
            <div className="card err">تعذّر تحميل البيانات: {loadErr} <button className="btn" onClick={load}>إعادة المحاولة</button></div>
          ) : !content ? (
            <div className="center">جاري تحميل المحتوى…</div>
          ) : (
            children
          )}
        </main>
      </div>
    </Ctx.Provider>
  );
}
