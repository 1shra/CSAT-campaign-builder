import type { ReactNode } from 'react';

interface TabButtonProps {
  active: boolean;
  onClick: () => void;
  icon?: ReactNode;
  children: ReactNode;
  vertical?: boolean;
}

export function TabButton({
  active,
  onClick,
  icon,
  children,
  vertical = false,
}: TabButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-2.5 rounded-lg font-medium transition-all duration-200 ${
        vertical
          ? `w-full px-4 py-3 text-sm ${active ? 'bg-indigo-50 text-indigo-700 shadow-sm' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`
          : `px-4 py-2 text-sm ${active ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`
      }`}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  );
}
