import { Search, X } from 'lucide-react';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  ariaLabel: string;
  className?: string;
}

export function SearchInput({
  value,
  onChange,
  placeholder,
  ariaLabel,
  className = '',
}: SearchInputProps) {
  return (
    <div className={`relative w-full max-w-[460px] ${className}`}>
      <Search
        size={16}
        aria-hidden="true"
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="w-full rounded-[2px] border border-outline-strong bg-glass-strong py-3 pl-10 pr-10 font-mono text-[12.5px] text-ink placeholder:text-muted transition-colors focus:border-ink focus:outline-none [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center rounded-[2px] border border-transparent text-muted transition-colors hover:border-outline-strong hover:bg-ink hover:text-canvas cursor-pointer"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}
