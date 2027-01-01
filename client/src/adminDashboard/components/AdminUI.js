import React, { useEffect, useRef } from "react";

export const id = value => String(value?._id || value || "");
export const byId = items => Object.fromEntries(items.map(item => [id(item), item]));
export const prettyDate = value => value ? new Date(value.length === 10 ? value + "T00:00:00" : value).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : "—";
export const timeLabel = value => value ? new Date(value).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) : "—";
export function localTime(value) {
  if (!value) return "";
  const date = new Date(value);
  return new Date(+date - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}
export function Status({ value }) {
  return <span className={"ad-status ad-status-" + String(value).toLowerCase()}>{value}</span>;
}
export function Empty({ children = "Nothing to show yet." }) {
  return <div className="ad-empty">{children}</div>;
}
export function Panel({ title, subtitle, action, children }) {
  return <section className="ad-panel"><div className="ad-panel-head"><div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>{action}</div>{children}</section>;
}
export function Metric({ label, value, detail, tone = "" }) {
  return <div className={"ad-metric " + tone}><div className="ad-metric-label">{label}</div><strong>{typeof value === "number" ? value.toLocaleString() : value}</strong>{detail && <span>{detail}</span>}</div>;
}
export function Table({ headers, children, empty, emptyMessage }) {
  return empty ? <Empty>{emptyMessage}</Empty> : <div className="ad-table-scroll"><table className="ad-table"><thead><tr>{headers.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{children}</tbody></table></div>;
}
export function Form({ title, onSubmit, onClose, busy, children, submitLabel = "Save" }) {
  const panel = useRef(null);
  useEffect(() => { panel.current?.scrollIntoView({ behavior: "smooth", block: "start" }); panel.current?.querySelector("input, select, textarea")?.focus({ preventScroll: true }); }, []);
  return <section className="ad-form-panel" ref={panel}>
    <div className="ad-panel-head"><h2>{title}</h2><button type="button" className="ad-button ad-secondary" onClick={onClose}>Close</button></div>
    <form onSubmit={async event => { event.preventDefault(); const values = Object.fromEntries(new FormData(event.currentTarget)); await onSubmit(values); }}>
      <div className="ad-form-grid">{children}</div>
      <div className="ad-form-actions"><button className="ad-button ad-secondary" type="button" onClick={onClose}>Cancel</button><button className="ad-button" type="submit" disabled={busy}>{busy ? "Saving…" : submitLabel}</button></div>
    </form>
  </section>;
}
export function Field({ label, name, type = "text", value = "", options, full, required = true, ...props }) {
  return <label className={"ad-field " + (full ? "ad-field-full" : "")}><span>{label}</span>
    {options ? <select name={name} defaultValue={value} required={required} {...props}><option value="">Select {label.toLowerCase()}</option>{options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</select>
      : type === "textarea" ? <textarea name={name} defaultValue={value} required={required} {...props} />
      : <input type={type} name={name} defaultValue={value} required={required} {...props} />}
  </label>;
}
export function Search({ value, onChange, placeholder = "Search…" }) {
  return <input className="ad-search" type="search" aria-label={placeholder} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}/>;
}
export function confirmDelete(label, action) {
  if (window.confirm(label)) action();
}
export function exportCsv(filename, headers, rows) {
  // Protect against spreadsheet formula injection from user-supplied text.
  const escape = value => {
    let s = String(value ?? "");
    if (/^[\s]*[=+\-@]/.test(s) || /^[\t\r\n]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  };
  const csv = [headers, ...rows].map(row => row.map(escape).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8;" }));
  const link = document.createElement("a");
  link.href = url; link.download = filename; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
