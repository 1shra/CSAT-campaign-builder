interface TextInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  maxLength?: number;
  showCharCount?: boolean;
  required?: boolean;
  multiline?: boolean;
  rows?: number;
  hideLabel?: boolean;
}

export function TextInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  error,
  maxLength,
  showCharCount = false,
  required = false,
  multiline = false,
  rows = 3,
  hideLabel = false,
}: TextInputProps) {
  const charCount = value.length;
  const limit = maxLength ?? (multiline ? 250 : 100);

  const inputClasses = `w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
    error ? 'border-red-300 focus:ring-red-400' : 'border-slate-200 hover:border-slate-300'
  }`;

  return (
    <div className="space-y-1.5">
      {!hideLabel && (
        <div className="flex items-center justify-between">
          <label htmlFor={id} className="block text-sm font-medium text-slate-700">
            {label}
            {required && <span className="ml-0.5 text-red-500">*</span>}
          </label>
          {showCharCount && (
            <span
              className={`text-xs ${charCount > limit ? 'text-red-500' : 'text-slate-400'}`}
            >
              {charCount}/{limit}
            </span>
          )}
        </div>
      )}
      {multiline ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          maxLength={maxLength}
          rows={rows}
          className={`${inputClasses} resize-none`}
        />
      ) : (
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          maxLength={maxLength}
          className={inputClasses}
        />
      )}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
