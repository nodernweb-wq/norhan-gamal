"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { api } from "./api";
import { Fields } from "./fields";
import { SECTIONS } from "./schema";
import { useAdmin } from "./AdminApp";

const pick = (content, keys) => Object.fromEntries(keys.map((k) => [k, content[k]]));

export function Overview() {
  return (
    <>
      <h1>أهلاً بك 👋</h1>
      <p className="lead">اختر القسم الذي تريد تعديله. كل تعديل تضغط عليه «حفظ ونشر» بيظهر على الموقع فوراً.</p>
      <div className="cards">
        {SECTIONS.map((s) => (
          <Link key={s.id} href={`/admin/${s.id}`} className="card tile">
            <span className="ic">{s.icon}</span>
            <strong>{s.title}</strong>
            <small>{s.desc}</small>
          </Link>
        ))}
      </div>
      <div className="card tips">
        <h2>نصائح سريعة</h2>
        <ul>
          <li>محتوى الموقع بالإنجليزي، فاكتب النصوص بالإنجليزي (الاسم العربي والعناوين العربية زي ما هي).</li>
          <li>الفيديو لازم يكون أقل من <b>100 ميجا</b> (MP4 مفضّل). الصور بدون حد عملي.</li>
          <li>صور الشغل والكولاج والـ AI والحيطان بتاخد أبعاد الصورة المرفوعة تلقائياً، فمفيش جزء بيتقص.</li>
          <li>مش هتظهر التعديلات للزوار إلا بعد الضغط على «حفظ ونشر».</li>
        </ul>
      </div>
    </>
  );
}

export function SectionEditor({ id }) {
  const sec = SECTIONS.find((s) => s.id === id);
  if (!sec) notFound();
  const { content, applySaved } = useAdmin();
  const initial = useMemo(() => pick(content, sec.keys), []); // eslint-disable-line react-hooks/exhaustive-deps
  const [draft, setDraft] = useState(initial);
  const [snap, setSnap] = useState(JSON.stringify(initial));
  const [status, setStatus] = useState({ type: "", text: "" });
  const [busy, setBusy] = useState(false);
  const dirty = JSON.stringify(draft) !== snap;

  useEffect(() => {
    if (!dirty) return;
    const h = (e) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const save = async () => {
    setBusy(true);
    setStatus({ type: "", text: "" });
    try {
      await api("/api/admin/content", { method: "PUT", body: { updates: draft } });
      applySaved(draft);
      setSnap(JSON.stringify(draft));
      setStatus({ type: "ok", text: "تم الحفظ والنشر ✓ الموقع اتحدّث" });
    } catch (e) {
      setStatus({ type: "err", text: e.message });
    }
    setBusy(false);
  };
  const reset = async () => {
    if (!confirm("هترجّع القسم ده لمحتواه الأصلي وتمسح تعديلاتك عليه. متأكد؟")) return;
    try {
      const d = await api("/api/admin/content?defaults=1");
      setDraft(pick(d, sec.keys));
      setStatus({ type: "", text: "تم استرجاع المحتوى الأصلي — اضغط «حفظ ونشر» لتأكيده" });
    } catch (e) {
      setStatus({ type: "err", text: e.message });
    }
  };

  return (
    <>
      <div className="page-head">
        <div>
          <h1>{sec.icon} {sec.title}</h1>
          <p className="lead">{sec.desc}</p>
        </div>
      </div>
      <Fields fields={sec.fields} value={draft} onChange={setDraft} ctx={{ root: draft }} />
      <div className="savebar">
        <span className={status.type}>{status.text || (dirty ? "● عندك تعديلات لم تُحفظ" : "كل التعديلات محفوظة")}</span>
        <button type="button" className="link" onClick={reset}>استرجاع الأصلي</button>
        <button type="button" className="btn primary" disabled={!dirty || busy} onClick={save}>{busy ? "جاري الحفظ…" : "حفظ ونشر"}</button>
      </div>
    </>
  );
}
