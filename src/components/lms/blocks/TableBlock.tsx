import React from 'react';
import { TableBlockPayloadSchema } from '@/lib/lms/schema';

interface TableBlockProps {
  title: string | null;
  payload: Record<string, unknown>;
}

export function TableBlock({ title, payload }: TableBlockProps) {
  const parsed = TableBlockPayloadSchema.safeParse(payload);
  if (!parsed.success) return null;
  const data = parsed.data;

  return (
    <div className="space-y-4">
      {title && (
        <h3 className="font-serif text-xl md:text-2xl text-[#171B3A] font-normal tracking-tight">
          {title}
        </h3>
      )}

      <div className="overflow-x-auto py-2">
        <table className="w-full text-left font-sans text-xs md:text-sm">
          <thead>
            <tr>
              {data.columns.map((col, idx) => (
                <th key={idx} className="pb-3 pr-6 font-mono text-[11px] uppercase tracking-wider text-[#A3A8B5] font-normal">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="space-y-2">
            {data.rows.map((row, rIdx) => (
              <tr key={rIdx}>
                {row.map((cell, cIdx) => (
                  <td key={cIdx} className="py-2 pr-6 text-[#171B3A] leading-relaxed align-top">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
