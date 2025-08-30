import { useMemo, useState } from 'react';
import { Button } from './button';

interface DatePickerProps {
  initial?: string; // yyyy-mm-dd
  onSelect: (isoDate: string) => void;
}

export function DatePicker({ initial, onSelect }: DatePickerProps) {
  const initialDate = initial ? new Date(initial) : new Date();
  const [cursor, setCursor] = useState(new Date(initialDate.getFullYear(), initialDate.getMonth(), 1));
  const [selected, setSelected] = useState(initialDate.toISOString().slice(0,10));

  const matrix = useMemo(() => {
    const firstDay = new Date(cursor.getFullYear(), cursor.getMonth(), 1).getDay();
    const daysInMonth = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate();
    const cells: (string | null)[] = Array(firstDay).fill(null).concat(
      Array.from({ length: daysInMonth }, (_, i) => new Date(cursor.getFullYear(), cursor.getMonth(), i + 1).toISOString().slice(0,10))
    );
    while (cells.length % 7 !== 0) cells.push(null);
    return Array.from({ length: cells.length / 7 }, (_, r) => cells.slice(r * 7, r * 7 + 7));
  }, [cursor]);

  const monthLabel = cursor.toLocaleString(undefined, { month: 'long', year: 'numeric' });

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Button size="sm" variant="ghost" onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}>{'<'}</Button>
        <div className="text-text font-medium">{monthLabel}</div>
        <Button size="sm" variant="ghost" onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}>{'>'}</Button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-text-muted text-[12px]">
        {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => <div key={d} className="py-1">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {matrix.flat().map((iso, idx) => (
          <button
            key={idx}
            disabled={!iso}
            onClick={() => { if (!iso) return; setSelected(iso); onSelect(iso); }}
            className={`h-8 rounded-md text-[12px] ${!iso ? 'opacity-30' : iso === selected ? 'bg-primary text-white' : 'bg-[#111315] text-text hover:bg-muted'} `}
          >
            {iso ? parseInt(iso.slice(8,10), 10) : ''}
          </button>
        ))}
      </div>
    </div>
  );
}


