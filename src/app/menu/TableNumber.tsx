"use client";

import { useSearchParams } from "next/navigation";

/** Shows "Table 7" when the menu was opened from a table card (/menu?table=7). */
export default function TableNumber() {
  const table = useSearchParams().get("table");
  if (!table || !/^\d{1,3}$/.test(table)) return null;
  return <span className="label">Table {table}</span>;
}
