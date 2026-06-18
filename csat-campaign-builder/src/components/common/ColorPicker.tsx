interface ColorPickerProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export function ColorPicker({ id, label, value, onChange }: ColorPickerProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <div className="flex items-center gap-3">
        <div className="relative">
          <input
            id={id}
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="h-10 w-10 cursor-pointer rounded-lg border border-slate-200 bg-white p-0.5 shadow-sm transition-shadow hover:shadow-md"
          />
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-mono text-slate-700 uppercase transition-colors hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          maxLength={7}
        />
      </div>
    </div>
  );
}
