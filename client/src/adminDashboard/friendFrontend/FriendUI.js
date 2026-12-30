import React from "react";

export function StatCard({ icon, color, value, label, change }) {
  return <div className="db-stat"><div className={"db-stat-icon "+color}>{icon}</div><div className="db-stat-info">
    <h3>{typeof value === "number" ? value.toLocaleString() : value}</h3><p>{label}</p>{change && <span>{change}</span>}
  </div></div>;
}
export const Empty = ({ children = "Nothing to show yet." }) => <div className="db-empty">{children}</div>;
export const Pill = ({ value }) => <span className={"db-status-pill "+String(value).toLowerCase()}>{value}</span>;
export function Table({ headers, rows, emptyMessage="No matching records." }) {
  return <div className="db-table-wrap"><table className="db-table"><thead><tr>{headers.map(h=><th key={h} scope="col">{h}</th>)}</tr></thead>
    <tbody>{rows.length ? rows : <tr><td colSpan={headers.length}><Empty>{emptyMessage}</Empty></td></tr>}</tbody></table></div>;
}
export const matches = (search,...values)=> values.filter(Boolean).join(" ").toLowerCase().includes(search.trim().toLowerCase());
export const countText = (n,label)=>n+" "+label+(n===1?"":"s");
