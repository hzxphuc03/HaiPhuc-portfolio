interface EqualizerDotsProps {
  className?: string;
}

export function EqualizerDots({ className = '' }: EqualizerDotsProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-3.5 items-end gap-[2px] ${className}`}
    >
      <span className="eq-bar h-full w-[2.5px] rounded-full bg-accent" />
      <span className="eq-bar h-full w-[2.5px] rounded-full bg-accent" />
      <span className="eq-bar h-full w-[2.5px] rounded-full bg-accent" />
    </span>
  );
}
