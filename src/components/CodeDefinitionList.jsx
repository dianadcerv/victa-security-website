import React from 'react';

/**
 * Stacked code + title rows that stay inside narrow sidebars (no hanging indent).
 */
export default function CodeDefinitionList({ items, codeClassName = 'shrink-0 w-14 font-semibold text-slate-100 tabular-nums' }) {
  return (
    <ul className="space-y-2 text-slate-300 text-[13px] leading-snug">
      {items.map((entry) => (
        <li key={entry.code} className="flex gap-2 items-start min-w-0">
          <span className={codeClassName}>{entry.code}</span>
          <span className="min-w-0 flex-1 break-words">
            {entry.title}
            {entry.primary ? (
              <span className="ml-1 text-[11px] font-semibold uppercase text-amber-500 whitespace-nowrap">(primary)</span>
            ) : null}
          </span>
        </li>
      ))}
    </ul>
  );
}