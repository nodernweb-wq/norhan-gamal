"use client";
import { useRef, useState } from "react";
import { uploadFile, youtubeToEmbed } from "./api";

function Label({ children, hint }) {
  return (
    <div className="lbl">
      <span>{children}</span>
      {hint ? <small>{hint}</small> : null}
    </div>
  );
}

// ─── زر رفع + progress ───
function Uploader({ kind, label, onDone }) {
  const ref = useRef(null);
  const [state, setState] = useState({ busy: false, pct: 0, err: "" });
  const pick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setState({ busy: true, pct: 0, err: "" });
    try {
      const r = await uploadFile(file, kind, (pct) => setState((s) => ({ ...s, pct })));
      onDone(r);
      setState({ busy: false, pct: 0, err: "" });
    } catch (err) {
      setState({ busy: false, pct: 0, err: err.message });
    }
  };
  return (
    <div className="uploader">
      <input ref={ref} type="file" hidden accept={kind === "video" ? "video/mp4,video/webm,video/quicktime" : "image/jpeg,image/png,image/webp,image/avif,image/gif"} onChange={pick} />
      <button type="button" className="btn" disabled={state.busy} onClick={() => ref.current?.click()}>
        {state.busy ? `جاري الرفع… ${state.pct}%` : label}
      </button>
      {state.busy ? <div className="bar"><i style={{ width: `${state.pct}%` }} /></div> : null}
      {state.err ? <p className="err">{state.err}</p> : null}
    </div>
  );
}

// ─── صورة: بتعدّل الـ object الأب (src/alt + ratio/width/height حسب الـ map) ───
function PhotoField({ f, value, onChange }) {
  const m = { src: "src", alt: "alt", ...(f.map || {}) };
  const v = value || {};
  const src = v[m.src];
  const onDone = (r) => {
    const next = { ...v, [m.src]: r.url };
    if (m.ratio && r.width) next[m.ratio] = `${r.width} / ${r.height}`;
    if (m.width) next[m.width] = r.width;
    if (m.height) next[m.height] = r.height;
    onChange(next);
  };
  const ratio = (m.ratio && v[m.ratio]) || (m.width && v[m.width] ? `${v[m.width]} / ${v[m.height]}` : "");
  return (
    <div className="field img-field">
      <Label hint={f.hint}>{f.label}</Label>
      <div className="img-row">
        <div className="thumb">{src ? <img src={src} alt="" /> : <span>لا توجد صورة</span>}</div>
        <div className="img-side">
          <Uploader kind="image" label={src ? "تغيير الصورة" : "رفع صورة"} onDone={onDone} />
          {ratio ? <small className="dim" dir="ltr">{ratio}</small> : null}
        </div>
      </div>
      {m.alt ? (
        <div className="field">
          <Label hint="مهم لمحركات البحث وقارئ الشاشة">وصف الصورة (Alt)</Label>
          <input dir="ltr" value={v[m.alt] ?? ""} onChange={(e) => onChange({ ...v, [m.alt]: e.target.value })} />
        </div>
      ) : null}
    </div>
  );
}

// ─── رابط صورة فقط ───
function UrlField({ f, value, onChange }) {
  return (
    <div className="field">
      <Label hint={f.hint}>{f.label}</Label>
      <div className="img-row">
        <div className="thumb">{value ? <img src={value} alt="" /> : <span>لا توجد صورة</span>}</div>
        <div className="img-side">
          <Uploader kind="image" label={value ? "تغيير الصورة" : "رفع صورة"} onDone={(r) => onChange(r.url)} />
        </div>
      </div>
    </div>
  );
}

function VideoField({ f, value, onChange }) {
  return (
    <div className="field">
      <Label hint={f.hint}>{f.label}</Label>
      {value ? <video className="vid" src={value} controls preload="metadata" /> : null}
      <Uploader kind="video" label={value ? "تغيير الفيديو" : "رفع فيديو"} onDone={(r) => onChange(r.url)} />
    </div>
  );
}

// ─── قائمة نصوص (سطر لكل عنصر) ───
function StrListField({ f, value, onChange }) {
  const arr = value || [];
  const [raw, setRaw] = useState(arr.join("\n"));
  const same = JSON.stringify(raw.split("\n").map((x) => x.trim()).filter(Boolean)) === JSON.stringify(arr);
  const shown = same ? raw : arr.join("\n"); // لو القيمة اتغيّرت من برّه (استرجاع الأصلي)
  return (
    <div className="field">
      <Label hint={f.hint}>{f.label}</Label>
      <textarea dir="ltr" rows={f.rows || Math.min(12, Math.max(4, arr.length + 1))} value={shown}
        onChange={(e) => { setRaw(e.target.value); onChange(e.target.value.split("\n").map((x) => x.trim()).filter(Boolean)); }} />
    </div>
  );
}

function SimpleField({ f, value, onChange }) {
  if (f.type === "select") {
    return (
      <div className="field"><Label hint={f.hint}>{f.label}</Label>
        <select value={value ?? ""} onChange={(e) => onChange(f.number ? Number(e.target.value) : e.target.value)}>{f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>
      </div>
    );
  }
  if (f.type === "bool") {
    return (
      <div className="field"><label className="chk"><input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} /> {f.label}</label></div>
    );
  }
  if (f.type === "color") {
    return (
      <label className="color"><input type="color" value={/^#[0-9a-f]{6}$/i.test(value || "") ? value : "#cccccc"} onChange={(e) => onChange(e.target.value)} /><small dir="ltr">{value}</small></label>
    );
  }
  if (f.type === "yt") {
    return (
      <div className="field"><Label hint={f.hint}>{f.label}</Label>
        <input dir="ltr" placeholder="https://www.youtube.com/watch?v=..." value={value ?? ""} onChange={(e) => onChange(youtubeToEmbed(e.target.value))} />
        <small className="hint">الصق رابط الفيديو العادي وهيتحوّل تلقائياً</small>
      </div>
    );
  }
  const Tag = f.multiline ? "textarea" : "input";
  return (
    <div className="field"><Label hint={f.hint}>{f.label}</Label>
      <Tag dir={f.dir || "ltr"} rows={f.multiline ? (f.tall ? 8 : 4) : undefined} value={value ?? ""} onChange={(e) => onChange(f.type === "number" ? Number(e.target.value) : e.target.value)} />
    </div>
  );
}

function CatsField({ f, value, onChange, ctx }) {
  const filters = (ctx.root.work?.filters || []).filter((x) => x.id !== "all");
  const cur = value || [];
  return (
    <div className="field"><Label hint={f.hint}>{f.label}</Label>
      <div className="checks">
        {filters.map((c) => (
          <label key={c.id}><input type="checkbox" checked={cur.includes(c.id)} onChange={(e) => onChange(e.target.checked ? [...cur, c.id] : cur.filter((x) => x !== c.id))} /> {c.label}</label>
        ))}
      </div>
    </div>
  );
}

// ─── قائمة عناصر ───
function ListField({ f, value, onChange, ctx }) {
  const items = value || [];
  const move = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    if (f.fixedFirst && (i === 0 || j === 0)) return;
    const a = [...items];
    [a[i], a[j]] = [a[j], a[i]];
    onChange(a);
  };
  return (
    <div className="field list">
      <Label hint={f.hint}>{f.label}</Label>
      {items.map((it, i) => {
        const locked = f.fixedFirst && i === 0;
        return (
          <details key={it.id || i} className="item">
            <summary>
              <span className="n">{i + 1}</span>
              <span className="ttl">{f.itemTitle?.(it) || `عنصر ${i + 1}`}</span>
              {!f.fixed && !locked ? (
                <span className="ops" onClick={(e) => e.preventDefault()}>
                  <button type="button" aria-label="لأعلى" onClick={() => move(i, -1)}>▲</button>
                  <button type="button" aria-label="لأسفل" onClick={() => move(i, 1)}>▼</button>
                  <button type="button" className="del" aria-label="حذف" onClick={() => confirm("متأكد من الحذف؟") && onChange(items.filter((_, k) => k !== i))}>🗑</button>
                </span>
              ) : null}
            </summary>
            <div className="item-body">
              <Fields fields={f.fields} value={it} onChange={(nv) => onChange(items.map((x, k) => (k === i ? nv : x)))} ctx={ctx} />
            </div>
          </details>
        );
      })}
      {!f.fixed ? <button type="button" className="btn add" onClick={() => onChange([...items, f.blank()])}>+ {f.addLabel || "إضافة"}</button> : null}
    </div>
  );
}

// ─── قائمة ألوان ثابتة العدد (mood board) ───
function ColorsField({ f, value, onChange }) {
  const arr = value || [];
  return (
    <div className="field"><Label hint={f.hint}>{f.label}</Label>
      <div className="colors">
        {arr.map((c, i) => (
          <SimpleField key={i} f={{ type: "color" }} value={c} onChange={(nv) => onChange(arr.map((x, k) => (k === i ? nv : x)))} />
        ))}
      </div>
    </div>
  );
}

export function Field({ f, value, onChange, ctx }) {
  switch (f.type) {
    case "photo": return <PhotoField f={f} value={value} onChange={onChange} />;
    case "url": return <UrlField f={f} value={value} onChange={onChange} />;
    case "video": return <VideoField f={f} value={value} onChange={onChange} />;
    case "strlist": return <StrListField f={f} value={value} onChange={onChange} />;
    case "colors": return <ColorsField f={f} value={value} onChange={onChange} />;
    case "cats": return <CatsField f={f} value={value} onChange={onChange} ctx={ctx} />;
    case "list": return <ListField f={f} value={value} onChange={onChange} ctx={ctx} />;
    case "obj":
      return (
        <fieldset className="group">
          {f.label ? <legend>{f.label}</legend> : null}
          <Fields fields={f.fields} value={value || {}} onChange={onChange} ctx={ctx} />
        </fieldset>
      );
    default: return <SimpleField f={f} value={value} onChange={onChange} />;
  }
}

export function Fields({ fields, value, onChange, ctx }) {
  return (
    <>
      {fields.map((f, i) => {
        if (f.when && !f.when(value)) return null;
        return (
          <Field
            key={f.key || `self-${i}`}
            f={f}
            ctx={ctx}
            value={f.self ? value : value?.[f.key]}
            onChange={(nv) => onChange(f.self ? nv : { ...value, [f.key]: nv })}
          />
        );
      })}
    </>
  );
}
