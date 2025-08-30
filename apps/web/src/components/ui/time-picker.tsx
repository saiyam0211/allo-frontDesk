interface TimePickerProps {
  slots: string[];
  selected?: string;
  onSelect: (time: string) => void;
}

export function TimePicker({ slots, selected, onSelect }: TimePickerProps) {
  return (
    <div className="grid grid-cols-3 gap-2 max-h-56 overflow-auto">
      {slots.map((t) => (
        <button
          key={t}
          onClick={() => onSelect(t)}
          className={`h-9 rounded-md text-[13px] ${selected === t ? 'bg-primary text-white' : 'bg-[#111315] text-text hover:bg-muted'}`}
        >
          {t}
        </button>
      ))}
      {slots.length === 0 && (
        <div className="col-span-3 text-center text-text-muted text-[13px] py-6">No slots for this date</div>
      )}
    </div>
  );
}


